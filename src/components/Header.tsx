"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ShieldCheck } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass bg-white/90 shadow-sm border-b border-sky-100/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="group-hover:scale-105 transition-transform duration-300">
            <Image 
              src="/Nouveau projet.png" 
              alt="MiniClim Logo" 
              width={40} 
              height={40} 
              className="w-10 h-10 object-contain"
            />
          </div>
          <div>
            <span className="text-lg sm:text-xl font-black font-display tracking-tight text-slate-950">
              Mini<span className="text-sky-600">Clim</span><span className="text-sky-400">.tn</span>
            </span>
            <div className="text-[9px] text-emerald-600 font-bold flex items-center gap-1 mt-[-2px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Boutique Officielle
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <button
            onClick={() => scrollToSection("features")}
            className="hover:text-sky-600 transition-colors cursor-pointer"
          >
            Pourquoi Nous
          </button>
          <button
            onClick={() => scrollToSection("offres")}
            className="hover:text-sky-600 transition-colors cursor-pointer"
          >
            Nos Offres
          </button>
          <button
            onClick={() => scrollToSection("reviews")}
            className="hover:text-sky-600 transition-colors cursor-pointer"
          >
            Avis Clients
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="hover:text-sky-600 transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Action Button & Cart */}
        <div className="flex items-center gap-3">
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer group"
            aria-label="Voir le panier"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-sky-600 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onCartClick}
            className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Commander
          </button>
        </div>

      </div>
    </header>
  );
}
