"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const mailLink = `mailto:avonremedies2022@gmail.com?subject=${encodeURIComponent(
    "Product Enquiry - AVON REMEDIES"
  )}&body=${encodeURIComponent(
    "Hello AVON REMEDIES PRIVATE LIMITED,\n\nI have a bulk requirement or special inquiry. Please contact me.\n\nName:\nPhone:\nMessage:"
  )}`;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-300 dark:bg-slate-950 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Company Profile */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/icon.png"
                alt="AVON REMEDIES Logo Icon"
                className="h-9 w-9 object-contain transition-transform duration-300 group-hover:rotate-12"
              />
              <div className="flex flex-col">
                <span className="font-sans text-base font-bold tracking-tight text-white leading-none">
                  AVON REMEDIES
                </span>
                <span className="font-mono text-[8px] tracking-widest text-[#3EB489] font-bold uppercase leading-none mt-1">
                  Private Limited
                </span>
              </div>
            </Link>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              AVON REMEDIES PRIVATE LIMITED is a premier pharmaceutical wholesale distributor. We are committed to supplying high-efficacy medicines, health supplements, and surgical essentials across PAN India.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#3EB489] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#3EB489] transition-colors">Our Products</Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-[#3EB489] transition-colors">Division</Link>
              </li>
              <li>
                <Link href="/franchise" className="hover:text-[#3EB489] transition-colors">Franchise</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Corporate
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-[#3EB489] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div className="flex flex-col gap-4">
            
            <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#3EB489] shrink-0" />
               <a href = "https://maps.app.goo.gl/nkvSgY46fHPaoXAR8"><span>AVON REMEDIES Hyderabad, India</span></a> 
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#3EB489] shrink-0" />
                <a href={mailLink} className="hover:text-[#3EB489] transition-colors">
                  avonremedies2022@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#3EB489] shrink-0" />
                <a href="tel:9121760899" className="hover:text-[#3EB489] transition-colors">
                  +91 91217 60899
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} AVON REMEDIES PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-[#3EB489] transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-[#3EB489] transition-colors">Terms of Service</Link>
            <Link href="/admin" className="hover:text-[#3EB489] transition-colors font-bold text-[#3EB489]">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
