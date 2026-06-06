import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// Define TypeScript interfaces for our data models
export interface IProduct {
  _id?: string;
  name: string;
  description: string;
  price: number;
  minOrderQty: number;
  category: string;
  image: string;
  createdAt?: string;
}

export interface IBlog {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: string;
  createdAt?: string;
}

export interface IApplication {
  _id?: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  resumeFilename: string;
  resumeData: string; // Base64 encoding of PDF or path
  coverLetter?: string;
  date: string;
}

const MONGODB_URI = process.env.MONGODB_URI || "";
const JSON_DB_PATH = path.join(process.cwd(), "src/data/db.json");

// In-memory / File fallback state
interface LocalDB {
  products: IProduct[];
  blogs: IBlog[];
  applications: IApplication[];
}

const DEFAULT_DB: LocalDB = {
  products: [],
  blogs: [],
  applications: [],
};

// Check and initialize local JSON database if MongoDB isn't used
function initLocalDB(): LocalDB {
  const dir = path.dirname(JSON_DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(JSON_DB_PATH)) {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), "utf8");
    return DEFAULT_DB;
  }
  try {
    const raw = fs.readFileSync(JSON_DB_PATH, "utf8");
    return JSON.parse(raw) as LocalDB;
  } catch (e) {
    console.error("Failed to parse local DB json, resetting", e);
    return DEFAULT_DB;
  }
}

function saveLocalDB(data: LocalDB) {
  try {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    console.error("Failed to write to local DB", e);
  }
}

// MongoDB Schemas
let ProductModel: mongoose.Model<any>;
let BlogModel: mongoose.Model<any>;
let ApplicationModel: mongoose.Model<any>;

let isMongoConnected = false;

async function connectToMongo() {
  if (isMongoConnected) return true;
  if (!MONGODB_URI) {
    return false;
  }
  try {
    // Avoid double compilation connection issues
    if (mongoose.connection.readyState >= 1) {
      isMongoConnected = true;
      return true;
    }
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    isMongoConnected = true;
    console.log("Connected to MongoDB successfully!");
    return true;
  } catch (e) {
    console.error("MongoDB connection failed, falling back to local file DB", e);
    isMongoConnected = false;
    return false;
  }
}

// Initialize Mongoose schemas if MongoDB is active
function getMongoModels() {
  if (!ProductModel) {
    const productSchema = new mongoose.Schema({
      name: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      minOrderQty: { type: Number, required: true },
      category: { type: String, required: true },
      image: { type: String, required: true },
      createdAt: { type: Date, default: Date.now },
    });
    ProductModel = mongoose.models.Product || mongoose.model("Product", productSchema);
  }

  if (!BlogModel) {
    const blogSchema = new mongoose.Schema({
      title: { type: String, required: true },
      slug: { type: String, required: true, unique: true },
      summary: { type: String, required: true },
      content: { type: String, required: true },
      category: { type: String, required: true },
      image: { type: String, required: true },
      date: { type: String, required: true },
      author: { type: String, required: true },
      createdAt: { type: Date, default: Date.now },
    });
    BlogModel = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
  }

  if (!ApplicationModel) {
    const applicationSchema = new mongoose.Schema({
      jobTitle: { type: String, required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      resumeFilename: { type: String, required: true },
      resumeData: { type: String, required: true },
      coverLetter: { type: String },
      date: { type: String, required: true },
    });
    ApplicationModel = mongoose.models.Application || mongoose.model("Application", applicationSchema);
  }

  return { ProductModel, BlogModel, ApplicationModel };
}

// Exposed Data Access Object (DAO) that abstracts MongoDB vs Local JSON
export const db = {
  // PRODUCTS
  async getProducts(): Promise<IProduct[]> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ProductModel } = getMongoModels();
      const items = await ProductModel.find({}).sort({ createdAt: -1 });
      return items.map(item => ({
        _id: item._id.toString(),
        name: item.name,
        description: item.description,
        price: item.price,
        minOrderQty: item.minOrderQty,
        category: item.category,
        image: item.image,
      }));
    } else {
      const data = initLocalDB();
      return data.products;
    }
  },

  async getProductById(id: string): Promise<IProduct | null> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ProductModel } = getMongoModels();
      try {
        const item = await ProductModel.findById(id);
        if (!item) return null;
        return {
          _id: item._id.toString(),
          name: item.name,
          description: item.description,
          price: item.price,
          minOrderQty: item.minOrderQty,
          category: item.category,
          image: item.image,
        };
      } catch {
        return null;
      }
    } else {
      const data = initLocalDB();
      return data.products.find(p => p._id === id) || null;
    }
  },

  async createProduct(product: Omit<IProduct, "_id">): Promise<IProduct> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ProductModel } = getMongoModels();
      const item = await ProductModel.create(product);
      return {
        _id: item._id.toString(),
        name: item.name,
        description: item.description,
        price: item.price,
        minOrderQty: item.minOrderQty,
        category: item.category,
        image: item.image,
      };
    } else {
      const data = initLocalDB();
      const newProduct: IProduct = {
        ...product,
        _id: Math.random().toString(36).substring(2, 9),
        createdAt: new Date().toISOString(),
      };
      data.products.unshift(newProduct);
      saveLocalDB(data);
      return newProduct;
    }
  },

  async updateProduct(id: string, productData: Partial<IProduct>): Promise<IProduct | null> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ProductModel } = getMongoModels();
      try {
        const item = await ProductModel.findByIdAndUpdate(id, productData, { new: true });
        if (!item) return null;
        return {
          _id: item._id.toString(),
          name: item.name,
          description: item.description,
          price: item.price,
          minOrderQty: item.minOrderQty,
          category: item.category,
          image: item.image,
        };
      } catch {
        return null;
      }
    } else {
      const data = initLocalDB();
      const index = data.products.findIndex(p => p._id === id);
      if (index === -1) return null;
      data.products[index] = { ...data.products[index], ...productData };
      saveLocalDB(data);
      return data.products[index];
    }
  },

  async deleteProduct(id: string): Promise<boolean> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ProductModel } = getMongoModels();
      try {
        const res = await ProductModel.findByIdAndDelete(id);
        return !!res;
      } catch {
        return false;
      }
    } else {
      const data = initLocalDB();
      const originalLength = data.products.length;
      data.products = data.products.filter(p => p._id !== id);
      saveLocalDB(data);
      return data.products.length < originalLength;
    }
  },

  // BLOGS
  async getBlogs(): Promise<IBlog[]> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { BlogModel } = getMongoModels();
      const items = await BlogModel.find({}).sort({ createdAt: -1 });
      return items.map(item => ({
        _id: item._id.toString(),
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        content: item.content,
        category: item.category,
        image: item.image,
        date: item.date,
        author: item.author,
      }));
    } else {
      const data = initLocalDB();
      return data.blogs;
    }
  },

  async getBlogBySlug(slug: string): Promise<IBlog | null> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { BlogModel } = getMongoModels();
      try {
        const item = await BlogModel.findOne({ slug });
        if (!item) return null;
        return {
          _id: item._id.toString(),
          title: item.title,
          slug: item.slug,
          summary: item.summary,
          content: item.content,
          category: item.category,
          image: item.image,
          date: item.date,
          author: item.author,
        };
      } catch {
        return null;
      }
    } else {
      const data = initLocalDB();
      return data.blogs.find(b => b.slug === slug) || null;
    }
  },

  async createBlog(blog: Omit<IBlog, "_id">): Promise<IBlog> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { BlogModel } = getMongoModels();
      const item = await BlogModel.create(blog);
      return {
        _id: item._id.toString(),
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        content: item.content,
        category: item.category,
        image: item.image,
        date: item.date,
        author: item.author,
      };
    } else {
      const data = initLocalDB();
      const newBlog: IBlog = {
        ...blog,
        _id: Math.random().toString(36).substring(2, 9),
        createdAt: new Date().toISOString(),
      };
      data.blogs.unshift(newBlog);
      saveLocalDB(data);
      return newBlog;
    }
  },

  // APPLICATIONS
  async getApplications(): Promise<IApplication[]> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ApplicationModel } = getMongoModels();
      const items = await ApplicationModel.find({}).sort({ _id: -1 });
      return items.map(item => ({
        _id: item._id.toString(),
        jobTitle: item.jobTitle,
        name: item.name,
        email: item.email,
        phone: item.phone,
        resumeFilename: item.resumeFilename,
        resumeData: item.resumeData,
        coverLetter: item.coverLetter,
        date: item.date,
      }));
    } else {
      const data = initLocalDB();
      return data.applications;
    }
  },

  async createApplication(app: Omit<IApplication, "_id">): Promise<IApplication> {
    const mongoActive = await connectToMongo();
    if (mongoActive) {
      const { ApplicationModel } = getMongoModels();
      const item = await ApplicationModel.create(app);
      return {
        _id: item._id.toString(),
        jobTitle: item.jobTitle,
        name: item.name,
        email: item.email,
        phone: item.phone,
        resumeFilename: item.resumeFilename,
        resumeData: item.resumeData,
        coverLetter: item.coverLetter,
        date: item.date,
      };
    } else {
      const data = initLocalDB();
      const newApp: IApplication = {
        ...app,
        _id: Math.random().toString(36).substring(2, 9),
      };
      data.applications.unshift(newApp);
      saveLocalDB(data);
      return newApp;
    }
  },
};
