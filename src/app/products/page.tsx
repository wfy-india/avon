"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { mockProducts, Product } from "@/lib/products";

// Waterdeep Blue color constant
const waterdeepBlue = "#0066CC";

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  tablets: ["tablet", "tablets"],
  capsules: ["capsule", "capsules"],
  softgel: ["softgel", "soft gel", "softgel capsule", "softgel capsules"],
  nutraceutical: ["nutraceutical", "nutraceuticals", "supplement", "supplements", "vitamin", "vitamins"],
  "dry-syrups": ["syrup", "dry syrup", "dry syrups"],
  injectables: ["injectable", "injectables", "injection", "injections"],
  ointments: ["ointment", "ointments", "cream", "creams", "gel", "gels"],
  drops: ["drop", "drops", "eye drop", "eye drops"],
  liquids: ["liquid", "liquids", "syrup", "syrups", "solution", "solutions"],
  soaps: ["soap", "soaps"],
};

const CATEGORY_LABELS: Record<string, string> = {
  tablets: "Tablets",
  capsules: "Capsules",
  softgel: "Softgel",
  nutraceutical: "Nutraceutical",
  "dry-syrups": "Dry Syrups",
  injectables: "Injectables",
  ointments: "Ointments",
  drops: "Drops",
  liquids: "Liquids",
  soaps: "Soaps",
};

/**
 * Skeleton card – mimics the final product card layout while data loads.
 */
function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-4 shadow-sm flex flex-col justify-between">
      <div>
        <div className="w-full aspect-square sm:aspect-[4/3] md:aspect-square bg-slate-200 rounded-lg" />
        <div className="mt-3 h-4 sm:h-5 w-3/4 bg-slate-200 rounded" />
        <div className="mt-2 h-3 sm:h-4 w-1/2 bg-slate-200 rounded" />
        <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div className="h-4 w-1/3 bg-slate-200 rounded" />
          <div className="h-3 w-1/4 bg-slate-200 rounded" />
        </div>
      </div>
      <div className="mt-4 h-8 sm:h-10 w-full bg-slate-200 rounded-lg sm:rounded-full" />
    </div>
  );
}

/**
 * Individual product card.
 */
function ProductCard({ product }: { product: Product }) {
  const whatsappLink = `https://wa.me/919121760899?text=${encodeURIComponent(
    `Hello AVON REMEDIES PRIVATE LIMITED,\nI am interested in ${product.name}.\nQuantity: \nPlease share price and availability.`
  )}`;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
      <div className="flex flex-col flex-grow">
        <div className="relative w-full aspect-square sm:aspect-[4/3] md:aspect-square bg-slate-100 dark:bg-slate-800 mb-2 sm:mb-4 rounded-lg overflow-hidden shrink-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded transition-transform duration-300 group-hover:scale-105"
            priority={false}
          />
        </div>
        <h3 className="text-xs sm:text-sm md:text-base font-bold text-slate-800 line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem] tracking-tight" title={product.name}>
          {product.name}
        </h3>
        <p className="mt-1 text-[10px] sm:text-xs md:text-sm text-slate-500 line-clamp-1 sm:line-clamp-2" title={product.description}>
          {product.description}
        </p>
      </div>
      <div>
        <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-t border-slate-100 pt-2">
          <div className="text-[#3EB489] text-xs sm:text-sm md:text-base font-extrabold">
            ₹{product.price} <span className="text-[9px] sm:text-[10px] md:text-xs font-normal text-slate-500">/ Box</span>
          </div>
          <div className="text-slate-500 text-[9px] sm:text-[10px] md:text-xs font-medium">
            MOQ: {product.moq}
          </div>
        </div>
        <Link
          href={whatsappLink}
          target="_blank"
          className="mt-3 block w-full text-center rounded-lg sm:rounded-full bg-[#3EB489] text-white py-1.5 sm:py-2 text-[10px] sm:text-xs md:text-sm font-semibold hover:bg-[#35a07a] transition-all active:scale-95 shadow-sm hover:shadow-md"
        >
          <span className="sm:hidden">Get Quote</span>
          <span className="hidden sm:inline">Order Now / Get Quote</span>
        </Link>
      </div>
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category")?.toLowerCase() ?? "";
  const division = searchParams?.get("division")?.toLowerCase() ?? "";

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
      if (!division) return true;
      return product.division?.toLowerCase() === division;
    })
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
          {division && (
            <p className="mt-3 text-sm text-slate-600">
              Showing {division.charAt(0).toUpperCase() + division.slice(1)} Division products.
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
            className="w-full max-w-md rounded-md border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-[#3EB489] focus:outline-none focus:ring-2 focus:ring-[#3EB489] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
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

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <section className="w-full min-h-screen bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Our Products</h1>
          <div className="flex justify-center mb-8">
            <div className="w-full max-w-md h-10 bg-slate-200 animate-pulse rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    }>
      <ProductsContent />
    </Suspense>
  );
}
