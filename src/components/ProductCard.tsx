"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { IProduct } from "@/lib/db";

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappLink = `https://wa.me/919121760899?text=${encodeURIComponent(`Hello AVON REMEDIES PRIVATE LIMITED,\n\nI am interested in ordering:\nProduct Name: ${product.name}\nQuantity: `)}`;

  return (
    <div className="group relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/50 p-2.5 sm:p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full">
      <div className="flex flex-col flex-grow">
        <div className="relative w-full aspect-square sm:aspect-[4/3] md:aspect-square bg-slate-100 dark:bg-slate-800 mb-2 sm:mb-4 rounded-lg overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <h3 className="text-xs sm:text-sm md:text-base font-bold text-slate-900 dark:text-white line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem] tracking-tight" title={product.name}>
          {product.name}
        </h3>
        <p className="mt-1 text-[10px] sm:text-xs md:text-sm text-slate-500 dark:text-slate-400 line-clamp-1 sm:line-clamp-2" title={product.description}>
          {product.description}
        </p>
      </div>
      <div>
        <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-t border-slate-100 dark:border-slate-800/50 pt-2">
          <div className="text-[#3EB489] dark:text-emerald-400 text-xs sm:text-sm md:text-base font-extrabold">
            ₹{product.price.toLocaleString()} <span className="text-[9px] sm:text-[10px] md:text-xs font-normal text-slate-500">/ Box</span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-[9px] sm:text-[10px] md:text-xs font-medium">
            MOQ: {product.minOrderQty}
          </div>
        </div>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg sm:rounded-full bg-[#3EB489] hover:bg-[#35a07a] text-white py-1.5 sm:py-2 text-[10px] sm:text-xs md:text-sm font-semibold transition-all active:scale-95 shadow-sm hover:shadow-md"
        >
          <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="sm:hidden">Order Now</span>
          <span className="hidden sm:inline">Order Now / Get Quote</span>
        </a>
      </div>
    </div>
  );
}
