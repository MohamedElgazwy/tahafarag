"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* Animation Variants */
const mobileMenu = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b-4 border-blue-950 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full border-2 border-amber-500 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/logo.jpg"
              alt="مكتب طه فراج للخدمات الحكومية"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-950 leading-none">مكتب طه فراج</h1>
            <span className="text-sm text-slate-500 font-medium">للخدمات الحكومية</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-slate-800 text-sm font-bold">
          {[
            { name: "الرئيسية", href: "/" },
            { name: "خدماتنا", href: "/services" },
            { name: "من نحن", href: "/about" },
            { name: "تواصل معنا", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative transition-colors duration-300 hover:text-blue-700"
            >
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-amber-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          
          <a 
            href="tel:01124991876" 
            className="bg-blue-950 hover:bg-blue-800 text-white px-5 py-2 rounded-lg transition-colors font-bold shadow-md"
            dir="ltr"
          >
            0112 499 1876
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-blue-950 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <motion.svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            animate={{ rotate: open ? 90 : 0 }}
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </motion.svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden bg-white border-t shadow-lg absolute w-full"
          >
            <div className="flex flex-col px-4 py-4 gap-2 text-slate-800 text-sm font-bold">
              {[
                { name: "الرئيسية", href: "/" },
                { name: "خدماتنا", href: "/services" },
                { name: "من نحن", href: "/about" },
                { name: "تواصل معنا", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg transition-all duration-300 hover:bg-blue-50 hover:text-blue-900 border-b border-slate-50 last:border-0"
                >
                  {item.name}
                </Link>
              ))}
              <a 
                href="tel:01124991876" 
                className="mt-2 text-center bg-blue-950 text-white px-4 py-3 rounded-lg font-bold shadow-md"
                dir="ltr"
              >
                0112 499 1876
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}