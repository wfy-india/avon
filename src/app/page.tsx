"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, Pill, Activity, ShieldCheck, Truck, ShieldAlert, Award, Baby, Heart, Globe } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Ensuring every pharmaceutical product meets high-quality standards.",
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    description: "Fast and efficient delivery network across multiple regions.",
  },
  {
    icon: Award,
    title: "Trusted Partner",
    description: "Committed to serving pharmacies, hospitals, and distributors.",
  },
  {
    icon: Globe,
    title: "Wide Network",
    description: "Extensive supply chain ensuring product availability.",
  },
];

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center bg-white text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[60vh] sm:min-h-screen overflow-hidden flex flex-col justify-center items-center">
        {/* Background Image — anchored top so the lower part crops first */}
        <div
          className="absolute inset-0 bg-[length:165%_auto] sm:bg-cover bg-[position:40%_0%] sm:bg-top select-none pointer-events-none"
          style={{
            backgroundImage: `url('/main/mainbg.png')`,
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center z-10">

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center sm:w-auto px-4"
          >
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3EB489] to-emerald-400 hover:from-[#35a07a] hover:to-emerald-500 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#3EB489]/20 transition-all hover:scale-105 active:scale-95"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="https://wa.me/919121760899"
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

      {/* 2. FEATURES STRIP */}
      <section className="relative z-20 w-full mt-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl border border-slate-100 bg-white shadow-xl">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center p-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3EB489]/10 text-[#3EB489] mb-3">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-extrabold text-slate-900">
                  {feature.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CORPORATE COMMITMENT */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#3EB489]">
              Who We Are
            </h2>
            <h3 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Pioneering Pharmaceutical Integrity Since Inception
            </h3>
            <p className="mt-6 text-base text-slate-600 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED is a trusted, state-of-the-art distributor of bulk medicines, active ingredients, and clinical healthcare supplements. By enforcing stringent WHO-GMP guidelines and partner compliance audits, we verify that every capsule, tablet, and surgical kit maintains therapeutic excellence.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              We operate out of multiple highly optimized warehouse hubs located centrally to support quick PAN India distribution channels, keeping delivery time frames low and product supplies highly consistent.
            </p>

          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[350px] md:h-[450px]">
            <div
              className="absolute inset-0 bg-cover bg-center select-none pointer-events-none"
              style={{
                backgroundImage: `url(/main/main2.jpeg)`,
              }}
            />

          </div>
        </div>
      </section>

      {/* 5. WHOLESALE ENQUIRY CTA BANNER */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="relative rounded-3xl overflow-hidden border border-[#3EB489]/20 bg-white text-slate-900 p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="relative z-10 flex flex-col max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Order Wholesale?
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Connect with our regional wholesale distributors. Get custom corporate pricing models, verified shipping slots, and instant stock availability reports.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
            <Link
              href="/products"
              className="flex items-center justify-center rounded-xl bg-white text-[#3EB489] hover:bg-slate-100 font-bold px-6 py-3.5 text-sm transition-all shadow-md active:scale-95 text-center"
            >
              Order Online
            </Link>
            <a
              href="https://wa.me/919121760899"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#3EB489] text-white hover:bg-[#35a07a] font-bold px-6 py-3.5 text-sm transition-all shadow-md active:scale-95 text-center"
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
