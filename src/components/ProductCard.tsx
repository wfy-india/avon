"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { IProduct } from "@/lib/db";

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(`Hello AVON REMEDIES PRIVATE LIMITED,\n\nI am interested in ordering:\nProduct Name: ${product.name}\nQuantity: `)}`;

  return (
    <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-lg transition-shadow hover:shadow-2xl border border-slate-200/70 dark:border-slate-800/50">
      <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-slate-900 dark:text-white truncate" title={product.name}>
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2" title={product.description}>
          {product.description}
        </p>
        <div className="mt-2 flex items-center justify-between text-sm font-medium text-teal-600 dark:text-teal-400">
          <span>₹{product.price.toLocaleString()}</span>
          <span>MOQ: {product.minOrderQty}</span>
        </div>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-teal-500 hover:bg-teal-600 text-white py-2 text-sm font-semibold transition-colors"
        >
          <PhoneCall className="h-4 w-4" />
          Order Now
        </a>
      </div>
    </div>
  );
}
