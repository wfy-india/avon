"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Pill, Mail, Phone, MapPin, Send, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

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
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500 text-white shadow-md transition-transform duration-300 group-hover:rotate-12">
                <Pill className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-base font-bold tracking-tight text-white leading-none">
                  AVON REMEDIES
                </span>
                <span className="font-mono text-[8px] tracking-widest text-teal-400 font-bold uppercase leading-none mt-1">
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
                <Link href="/" className="hover:text-teal-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-teal-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/facility" className="hover:text-teal-400 transition-colors">Our Facility</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-teal-400 transition-colors">Our Products</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-teal-400 transition-colors">Product Gallery</Link>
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
                <Link href="/presence" className="hover:text-teal-400 transition-colors">Our Presence</Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-teal-400 transition-colors">Our Divisions</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-teal-400 transition-colors">Our Blog</Link>
              </li>
              <li>
                <Link href="/career" className="hover:text-teal-400 transition-colors">Career Openings</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-400 transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h3>
            <p className="text-xs text-slate-400">
              Subscribe to receive updates on new product launches and pharmaceutical news.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-slate-800/80 border border-slate-700 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-all"
                required
              />
              <button
                type="submit"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors shrink-0"
              >
                {subscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                <span>AVON Complex, Industrial Area, Hyderabad, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                <span>info@avonremedies.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                <span>+91 99999 99999</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} AVON REMEDIES PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
            <Link href="/admin" className="hover:text-teal-400 transition-colors font-bold text-teal-500">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
