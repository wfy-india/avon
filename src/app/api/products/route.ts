import { NextResponse } from "next/server";
import { db } from "@/lib/db";

type SearchParams = {
  q?: string; // search term
  category?: string;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params: SearchParams = {
    q: searchParams.get("q") ?? undefined,
    category: searchParams.get("category") ?? undefined,
  };

  const allProducts = await db.getProducts();

  let filtered = allProducts;

  if (params.q) {
    const term = params.q.toLowerCase();
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    );
  }

  if (params.category) {
    filtered = filtered.filter((p) => p.category === params.category);
  }

  return NextResponse.json({ products: filtered });
}
