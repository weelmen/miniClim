"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { Product } from "./Bestsellers";

interface StickyCTAProps {
  product: Product | null;
  onClick: () => void;
}

export default function StickyCTA({ product, onClick }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling down 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product || !isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-sky-100/50 shadow-xl py-3 px-4 flex items-center justify-between sm:hidden animate-slide-up">
      
      {/* Product Mini Info */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 bg-slate-50 border border-sky-100/50 rounded-lg p-1 flex items-center justify-center shrink-0">
          {product.image ? (
            <img src={product.image} alt={product.name} className="object-contain max-h-full" />
          ) : (
            <span className="text-xs">❄️</span>
          )}
        </div>
        <div>
          <h4 className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-1">{product.name}</h4>
          <span className="text-xs font-bold text-slate-800">{product.price} TND</span>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onClick}
        className="bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
      >
        <Zap className="w-3.5 h-3.5 fill-current" />
        Commander
      </button>

    </div>
  );
}
