"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { mockProducts, Product } from "@/lib/products";

// Waterdeep Blue color constant
const waterdeepBlue = "#0066CC";

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  tablets: ["tablet", "tablets"],
  capsules: ["capsule", "capsules"],
  "dry-syrups": ["syrup", "dry syrup", "dry syrups"],
  "dry-powder": ["powder", "dry powder"],
  injection: ["injection", "injections"],
  manufacturer: ["manufacturer"],
  "liquid-injections": ["liquid injection", "liquid injections"],
  "eye-drops": ["eye drops", "eye drop"],
  "liquid-syrups": ["liquid syrup", "liquid syrups"],
  "softgel-capsules": ["softgel", "softgel capsule", "softgel capsules"],
};

const CATEGORY_LABELS: Record<string, string> = {
  tablets: "Tablets",
  capsules: "Capsules",
  "dry-syrups": "Dry Syrups",
  "dry-powder": "Dry Powder",
  injection: "Injection",
  manufacturer: "Manufacturer",
  "liquid-injections": "Liquid Injections",
  "eye-drops": "Eye Drops",
  "liquid-syrups": "Liquid Syrups",
  "softgel-capsules": "Softgel Capsules",
};

/**
 * Skeleton card – mimics the final product card layout while data loads.
 */
function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-48 w-full bg-slate-200 rounded" />
      <div className="mt-4 h-5 w-3/4 bg-slate-200 rounded" />
      <div className="mt-2 h-4 w-1/2 bg-slate-200 rounded" />
      <div className="mt-3 h-5 w-1/3 bg-slate-200 rounded" />
      <div className="mt-2 h-5 w-1/4 bg-slate-200 rounded" />
      <div className="mt-4 h-10 w-full bg-slate-200 rounded" />
    </div>
  );
}

/**
 * Individual product card.
 */
function ProductCard({ product }: { product: Product }) {
  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(
    `Hello AVON REMEDIES PRIVATE LIMITED,\nI am interested in ${product.name}.\nQuantity: \nPlease share price and availability.`
  )}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-xl transition-shadow">
      <div className="relative h-48 w-full mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover rounded"
          priority={false}
        />
      </div>
      <h3 className="text-lg font-semibold text-slate-800">{product.name}</h3>
      <p className="mt-1 text-sm text-slate-600 line-clamp-2">{product.description}</p>
      <div className="mt-3 text-teal-600 font-medium">₹{product.price} / Box</div>
      <div className="mt-1 text-slate-500 text-sm">MOQ: {product.moq}</div>
      <Link
        href={whatsappLink}
        target="_blank"
        className="mt-4 block w-full text-center rounded-full bg-[#0066CC] text-white py-2 font-medium hover:scale-105 hover:shadow-lg transition-transform"
      >
        Order Now / Get Quote
      </Link>
    </div>
  );
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category")?.toLowerCase() ?? "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Simulate data fetch delay for skeleton UI
  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const filtered = products
    .filter((product) => {
      if (!category) return true;
      const keywords = CATEGORY_KEYWORDS[category];
      if (!keywords) return true;
      const name = product.name.toLowerCase();
      const description = product.description.toLowerCase();
      return keywords.some((keyword) => name.includes(keyword) || description.includes(keyword));
    })
    .filter((product) => {
      if (!search.trim()) return true;
      const query = search.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });

  return (
    <section className="w-full min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Our Products
          </h1>
          {category && (
            <p className="mt-3 text-sm text-slate-600">
              Showing {CATEGORY_LABELS[category] ?? "Selected"} category.
            </p>
          )}
        </div>
        {/* Search bar */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md rounded-md border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
            : filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">No products found</h2>
            <p className="mt-3 text-sm text-slate-600">
              Try a broader search term or remove the category filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
