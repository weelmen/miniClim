"use client";

import Image from "next/image";
import { Check, CheckCircle2, ShoppingCart } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  badge: string;
  tag: string;
  rating: number;
  reviewsCount: number;
  stockLeft: number;
  image: string;
  description: string;
  benefits: string[];
}

export const BEST_SELLERS: Product[] = [
  {
    id: "mini-clim-1",
    name: "1x Mini Climatiseur Portable USB",
    price: 89,
    originalPrice: 149,
    badge: "Offre Standard ❄️",
    tag: "Usage Personnel",
    rating: 4.9,
    reviewsCount: 184,
    stockLeft: 3,
    image: "/hero-cooler.png",
    description: "Parfait pour rafraîchir un bureau ou une table de chevet. Prise en main rapide et transport facile.",
    benefits: ["1x Climatiseur Hydro-Fresh", "1x Câble d'alimentation USB", "Livraison gratuite sous 24/48h"],
  },
  {
    id: "mini-clim-2",
    name: "2x Mini Climatiseurs (Pack Duo)",
    price: 149,
    originalPrice: 298,
    badge: "Choix Préféré 🌟",
    tag: "Recommandé - Duo Pack",
    rating: 4.9,
    reviewsCount: 242,
    stockLeft: 5,
    image: "/hero-cooler.png",
    description: "Idéal pour équiper le salon et la chambre, ou pour travailler au bureau et à la maison sans transporter l'appareil.",
    benefits: ["2x Climatiseurs Hydro-Fresh", "2x Câbles d'alimentation USB", "Idéal pour couple ou bureau + maison", "Économie de 29 TND sur le lot", "Livraison gratuite sous 24/48h"],
  },
  {
    id: "mini-clim-3",
    name: "3x Mini Climatiseurs (Pack Famille)",
    price: 199,
    originalPrice: 447,
    badge: "Meilleure Offre 💎",
    tag: "Économie Maximale",
    rating: 5.0,
    reviewsCount: 128,
    stockLeft: 2,
    image: "/hero-cooler.png",
    description: "La solution ultime pour toute la famille. Équipez les chambres des enfants et la cuisine pour passer un été serein.",
    benefits: ["3x Climatiseurs Hydro-Fresh", "3x Câbles d'alimentation USB", "Idéal pour équiper toute la famille", "Économie massive de 68 TND", "Livraison gratuite sous 24/48h"],
  },
];

interface BestsellersProps {
  onSelectProduct: (product: Product) => void;
  selectedProductId: string;
}

export default function Bestsellers({ onSelectProduct, selectedProductId }: BestsellersProps) {
  return (
    <section id="offres" className="py-16 md:py-24 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="bg-sky-100 text-sky-800 text-xs font-bold tracking-widest px-3.5 py-1.5 rounded-full uppercase">
            Nos Packs Spéciaux d'Été ❄️
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-slate-950 pt-2">
            Commandez Plus, Économisez Plus !
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Choisissez l'offre qui convient le mieux à vos besoins. Livraison rapide 100% gratuite et paiement sécurisé à la livraison partout en Tunisie.
          </p>
        </div>

        {/* Custom Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {BEST_SELLERS.map((product) => {
            const isSelected = selectedProductId === product.id;
            const isRecommended = product.id === "mini-clim-2";
            const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className={`relative rounded-[2rem] bg-white border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                  isSelected 
                    ? "border-sky-600 ring-4 ring-sky-100 bg-sky-50/10 scale-[1.02]" 
                    : isRecommended 
                      ? "border-sky-200" 
                      : "border-slate-100"
                }`}
              >
                {/* Popularity Tag */}
                {isRecommended && (
                  <div className="absolute top-0 right-0 left-0 bg-sky-600 text-white text-center py-1.5 text-[11px] font-black uppercase tracking-widest">
                    L'offre la plus achetée 🔥
                  </div>
                )}

                <div className={`p-6 sm:p-8 flex flex-col flex-grow ${isRecommended ? "pt-12" : ""}`}>
                  
                  {/* Top line with badges */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      isRecommended 
                        ? "bg-sky-100 text-sky-800" 
                        : "bg-slate-100 text-slate-700"
                    }`}>
                      {product.badge}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      -{discountPercentage}% d'économie
                    </span>
                  </div>

                  {/* Quantity Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                    {product.name}
                  </h3>
                  
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Divider */}
                  <hr className="my-5 border-slate-100" />

                  {/* Benefits */}
                  <ul className="space-y-2.5 flex-grow">
                    {product.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-normal">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing Block */}
                  <div className="mt-8 pt-5 border-t border-slate-100 flex items-end justify-between">
                    <div>
                      <span className="text-slate-400 line-through text-xs font-semibold block">
                        {product.originalPrice} TND
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-slate-950 font-display">
                          {product.price}
                        </span>
                        <span className="text-sm font-bold text-slate-800">TND</span>
                      </div>
                    </div>
                    
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50/50 px-2 py-1 rounded-lg">
                      Livraison Offerte
                    </span>
                  </div>
                </div>

                {/* Selection Footer CTA */}
                <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className={`w-full font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                      isSelected
                        ? "bg-sky-600 text-white shadow-sm"
                        : "bg-slate-900 hover:bg-sky-600 text-white"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Pack Sélectionné</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Sélectionner ce Pack</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
