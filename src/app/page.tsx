"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, Pill, Activity, ShieldCheck, Truck, ShieldAlert, Award } from "lucide-react";
import { motion } from "framer-motion";
import Counter from "@/components/Counter";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-slate-950 py-24 md:py-36 flex flex-col justify-center items-center">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90 select-none pointer-events-none"
          style={{
            backgroundImage: `url('/main/mainbg.jpg')`,
          }}
        />
        {/* Linear Gradients overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute inset-0 grid-pattern opacity-10" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-400"
          >
            <Award className="h-4 w-4" />
            <span>WHO-GMP & ISO 9001:2015 Certified Wholesale</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-4xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
          >
            AVON REMEDIES <br />
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              PRIVATE LIMITED
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-2xl text-base text-slate-300 md:text-lg lg:text-xl leading-relaxed"
          >
            Your trusted bulk pharmaceutical partner. Delivering high-quality generics, clinical nutraceuticals, OTC medicines, and surgical equipment with absolute quality verification and speed.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center sm:w-auto px-4"
          >
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900/90 px-8 py-4 text-sm font-semibold text-slate-200 transition-all hover:scale-105"
            >
              <span>Contact Us</span>
            </Link>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba56] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105"
            >
              <PhoneCall className="h-4 w-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS & HIGHLIGHTS STRIP */}
      <section className="relative z-20 w-full -mt-8 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl glass-panel shadow-xl">
          <div className="flex flex-col items-center justify-center text-center p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 mb-3">
              <Pill className="h-6 w-6" />
            </div>
            <span className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              <Counter end={200} suffix="+" />
            </span>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Premium Products
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-4 border-l border-slate-100 dark:border-slate-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-3">
              <Activity className="h-6 w-6" />
            </div>
            <span className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              <Counter end={28} suffix="+" />
            </span>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              States Served
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-4 border-l border-slate-100 dark:border-slate-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <span className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              <Counter end={100} suffix="%" />
            </span>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Quality Assured
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-4 border-l border-slate-100 dark:border-slate-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-3">
              <Truck className="h-6 w-6" />
            </div>
            <span className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              <Counter end={24} suffix="/7" />
            </span>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Delivery Support
            </span>
          </div>
        </div>
      </section>

      {/* 3. CORPORATE COMMITMENT */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-teal-500">
              Who We Are
            </h2>
            <h3 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              Pioneering Pharmaceutical Integrity Since Inception
            </h3>
            <p className="mt-6 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED is a trusted, state-of-the-art distributor of bulk medicines, active ingredients, and clinical healthcare supplements. By enforcing stringent WHO-GMP guidelines and partner compliance audits, we verify that every capsule, tablet, and surgical kit maintains therapeutic excellence.
            </p>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We operate out of multiple highly optimized warehouse hubs located centrally to support quick PAN India distribution channels, keeping delivery time frames low and product supplies highly consistent.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-semibold text-teal-600 dark:text-teal-400 hover:gap-3 transition-all"
              >
                <span>Read Our Corporate Journey</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[350px] md:h-[450px]">
            <div
              className="absolute inset-0 bg-cover bg-center select-none pointer-events-none"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=800&auto=format&fit=crop&q=80')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl glass-panel text-slate-800 dark:text-white">
              <p className="font-semibold text-sm">"At AVON, quality controls aren't checkpoints; they are the core values guiding every package we ship."</p>
              <p className="text-xs text-teal-500 dark:text-teal-400 font-bold mt-2">— AVON Quality Control Board</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY DIVISIONS */}
      <section className="w-full py-20 bg-slate-100 dark:bg-slate-900/40 px-4 sm:px-6 lg:px-8 border-y border-slate-200/55 dark:border-slate-800/50">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-wider text-teal-500">
            Our Divisions
          </h2>
          <h3 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Specialized Solutions For Healthcare Needs
          </h3>
          <p className="mt-4 mx-auto max-w-2xl text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            We divide our operations across 5 distinct pharma segments to ensure dedicated customer service, research verification, and stock consistency.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { title: "Generic Medicines", desc: "Essential therapeutic equivalents.", icon: Pill, color: "text-blue-500 bg-blue-500/10" },
              { title: "Nutraceuticals", desc: "Premium vitamins & clinical formulations.", icon: Activity, color: "text-emerald-500 bg-emerald-500/10" },
              { title: "OTC Products", desc: "Over-the-counter wellness supplies.", icon: ShieldCheck, color: "text-purple-500 bg-purple-500/10" },
              { title: "Healthcare Distribution", desc: "Logistics infrastructure for healthcare institutions.", icon: Truck, color: "text-cyan-500 bg-cyan-500/10" },
              { title: "Surgical Products", desc: "Certified clinical instruments & diagnostics.", icon: Award, color: "text-teal-500 bg-teal-500/10" },
            ].map((div, i) => (
              <Link
                key={i}
                href="/divisions"
                className="group flex flex-col p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${div.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <div className="h-6 w-6"><div className="w-full h-full flex items-center justify-center"><div className="w-6 h-6">{React.createElement(div.icon)}</div></div></div>
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white group-hover:text-teal-500 transition-colors">
                  {div.title}
                </h4>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {div.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHOLESALE ENQUIRY CTA BANNER */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-500 to-emerald-600 text-white p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="absolute inset-0 grid-pattern opacity-10" />
          <div className="relative z-10 flex flex-col max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Order Wholesale?
            </h3>
            <p className="mt-4 text-sm sm:text-base text-teal-50/90 leading-relaxed">
              Connect with our regional wholesale distributors. Get custom corporate pricing models, verified shipping slots, and instant stock availability reports.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
            <Link
              href="/products"
              className="flex items-center justify-center rounded-xl bg-white text-teal-700 hover:bg-slate-100 font-bold px-6 py-3.5 text-sm transition-all shadow-md active:scale-95 text-center"
            >
              Order Online
            </Link>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-bold px-6 py-3.5 text-sm transition-all shadow-md active:scale-95 text-center"
            >
              <PhoneCall className="h-4 w-4" />
              <span>WhatsApp Connect</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
