"use client";

import Image from "next/image";
import { ArrowRight, ShieldCheck, Truck, Zap } from "lucide-react";

interface HeroProps {
  onCtaClick: () => void;
  onSecondaryClick: () => void;
}

export default function Hero({ onCtaClick, onSecondaryClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-slate-50 to-slate-50 pt-8 pb-16 md:py-24">
      {/* Background soft blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-sky-100/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Elegant Tag */}
            <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-800 px-3.5 py-1.5 rounded-full border border-sky-100 text-xs sm:text-sm font-semibold mx-auto lg:mx-0">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              <span>Saison Estivale 2026 - Confort & Fraîcheur</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-slate-950 leading-[1.15] sm:leading-none">
              Face à la chaleur,<br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                Restez toujours au frais 🌬️
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Ne laissez plus la canicule et les coupures d'électricité gâcher vos journées. 
              Notre mini climatiseur portable rechargeable vous procure un vent de fraîcheur instantané, où que vous soyez : bureau, chambre ou voiture.
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 text-left pt-2">
              <div className="flex items-start gap-2">
                <Truck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Livraison Gratuite</h4>
                  <p className="text-[10px] text-slate-500">24h - 48h en Tunisie</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Paiement en Espèces</h4>
                  <p className="text-[10px] text-slate-500">Sécurisé à la livraison</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Zap className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Rechargeable</h4>
                  <p className="text-[10px] text-slate-500">Autonomie sur batterie</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onCtaClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-sky-600 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-sky-500/10 active:scale-98 transition-all cursor-pointer"
              >
                Commander maintenant
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onSecondaryClick}
                className="w-full sm:w-auto flex items-center justify-center bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-base px-8 py-4 rounded-xl active:scale-98 transition-all cursor-pointer"
              >
                Voir les packs ❄️
              </button>
            </div>

            {/* Status Badge */}
            <p className="text-xs text-emerald-600 font-medium flex items-center justify-center lg:justify-start gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              Produit disponible en Tunisie - Expédition sous 24h
            </p>
          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-[2rem] bg-gradient-to-tr from-sky-400 to-sky-200 p-0.5 shadow-xl">
              
              {/* White background card inside */}
              <div className="w-full h-full rounded-[1.95rem] bg-white overflow-hidden relative flex flex-col justify-center items-center p-6">
                
                {/* Visual */}
                <div className="relative w-full h-full flex justify-center items-center">
                  <Image
                    src="/hero-cooler.png"
                    alt="Mini Climatiseur Portable"
                    width={330}
                    height={330}
                    className="object-contain hover:scale-102 transition-transform duration-500"
                    priority
                  />
                  
                  {/* Floating Micro-Badges */}
                  <div className="absolute top-2 right-2 bg-sky-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                    VENTILATION 3-EN-1
                  </div>
                  
                  <div className="absolute bottom-4 left-2 bg-white/95 border border-sky-100 rounded-xl p-2.5 shadow-md flex items-center gap-2 max-w-[170px]">
                    <div className="bg-sky-100 text-sky-600 p-1 rounded-lg">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-800">Technologie Hydro 💨</h4>
                      <p className="text-[8px] text-slate-500">Fraîcheur à base d'eau</p>
                    </div>
                  </div>

                  <div className="absolute top-1/2 -left-4 bg-white border border-sky-50 rounded-xl py-2 px-3 shadow-md text-center">
                    <span className="text-[10px] font-medium text-slate-400 line-through block">149 TND</span>
                    <span className="text-sm font-bold text-slate-900">89 TND</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
