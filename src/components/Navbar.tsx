"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "Division", href: "/divisions" },
  { label: "Franchise", href: "/franchise" },
  { label: "Contact Us", href: "/contact" },

];

const PRODUCT_CATEGORIES = [
  { label: "Tablets", href: "/products?category=tablets" },
  { label: "Capsules", href: "/products?category=capsules" },
  { label: "Softgel", href: "/products?category=softgel" },
  { label: "Nutraceutical", href: "/products?category=nutraceutical" },
  { label: "Dry Syrups", href: "/products?category=dry-syrups" },
  { label: "Injectables", href: "/products?category=injectables" },
  { label: "Ointments", href: "/products?category=ointments" },
  { label: "Drops", href: "/products?category=drops" },
  { label: "Liquids", href: "/products?category=liquids" },
  { label: "Soaps", href: "/products?category=soaps" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-lg border-b border-slate-200/50 transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="AVON REMEDIES PRIVATE LIMITED Logo"
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;

            if (item.label === "Our Products") {
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                      isActive ? "text-[#3EB489]" : "text-slate-600 hover:text-[#3EB489]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="inline h-3 w-3 ml-1 transition-transform group-hover:rotate-180" />
                  </Link>

                  <div className="pointer-events-none absolute left-0 top-full z-20 mt-2 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto">
                    <div className="space-y-1 p-3">
                      <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
                        Product Categories
                      </div>
                      {PRODUCT_CATEGORIES.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#3EB489]"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${isActive
                  ? "text-[#3EB489]"
                  : "text-slate-600 hover:text-[#3EB489]"
                  }`}
              >
                {item.label}

                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#3EB489]"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* WHATSAPP CTA */}
          <a
            href="https://wa.me/919121760899?text=Hello%20AVON%20REMEDIES%20PRIVATE%20LIMITED,%20I%20would%20like%20to%20know%20more%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 rounded-xl bg-[#3EB489] hover:bg-[#35a07a] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#3EB489]/20 transition-all duration-300 hover:scale-105"
          >
            <PhoneCall className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex xl:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-white xl:hidden"
            />

            {/* DRAWER */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white shadow-2xl border-l border-slate-200 px-6 py-6 flex flex-col xl:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-black tracking-[0.3em] text-[#3EB489] uppercase">
                  Menu
                </span>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        className="py-3 px-2 text-sm font-bold uppercase tracking-wider border-b border-slate-100 transition-colors text-black hover:text-black"
                      >
                        {item.label}
                      </Link>

                      {item.label === "Our Products" && (
                        <div className="mt-2 space-y-1 px-4">
                          {PRODUCT_CATEGORIES.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className="block rounded-2xl px-3 py-2 text-sm text-black uppercase tracking-wide transition-colors hover:bg-slate-100 hover:text-black"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-slate-200">
                <a
                  href="https://wa.me/919121760899?text=Hello%20AVON%20REMEDIES%20PRIVATE%20LIMITED,%20I%20would%20like%20to%20know%20more%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3EB489] hover:bg-[#35a07a] py-3 text-sm font-semibold text-white shadow-md transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
