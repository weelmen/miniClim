"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck, PhoneCall, Heart, Truck } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Bestsellers, { BEST_SELLERS, Product } from "@/components/Bestsellers";
import WhyChooseUs from "@/components/WhyChooseUs";
import SocialProof from "@/components/SocialProof";
import Faq from "@/components/Faq";
import CheckoutForm from "@/components/CheckoutForm";
import StickyCTA from "@/components/StickyCTA";
import WhatsAppBubble from "@/components/WhatsAppBubble";

export default function Home() {
  // Default to the Recommended Duo Pack (index 1 of BEST_SELLERS)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(BEST_SELLERS[1]);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  // Smooth scroll helpers
  const scrollToCheckout = () => {
    const element = document.getElementById("checkout-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToBestsellers = () => {
    const element = document.getElementById("offres");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    scrollToCheckout();
  };

  const handleOrderSuccess = (orderData: any) => {
    setOrderDetails(orderData);
    setOrderCompleted(true);
    // Scroll to top to see confirmation
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-sky-500 selection:text-white">
      {/* Top Banner & Navigation */}
      <AnnouncementBar />
      <Header cartCount={selectedProduct ? 1 : 0} onCartClick={scrollToCheckout} />

      {!orderCompleted ? (
        <main className="flex-grow">
          {/* Hero Banner Section */}
          <Hero onCtaClick={scrollToCheckout} onSecondaryClick={scrollToBestsellers} />

          {/* Product Offer Section (Package Selector) */}
          <Bestsellers onSelectProduct={handleSelectProduct} selectedProductId={selectedProduct?.id || ""} />

          {/* Value Propositions / Why choose us */}
          <WhyChooseUs />

          {/* Customer Testimonials / Social Proof */}
          <SocialProof />

          {/* FAQs Accordions */}
          <Faq />

          {/* One-Page Checkout Area */}
          <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-sky-50/20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Trust & Info Header */}
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
                <span className="bg-sky-50 text-sky-800 text-[10px] sm:text-xs font-bold tracking-widest px-3.5 py-1.5 rounded-full uppercase border border-sky-100">
                  Formulaire Sécurisé 🔒
                </span>
                <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight text-slate-900 pt-2">
                  Commandez en 30 Secondes ⏱️
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Remplissez vos coordonnées ci-dessous. Pas besoin de carte bancaire, payez en espèces à la livraison. Livraison gratuite et expédiée sous 24/48h.
                </p>
              </div>

              {/* Interactive Checkout Form */}
              <CheckoutForm 
                selectedProduct={selectedProduct} 
                onSuccess={handleOrderSuccess} 
              />

            </div>
          </section>
        </main>
      ) : (
        /* SUCCESS / THANK YOU SCREEN */
        <main className="flex-grow py-16 md:py-24 bg-gradient-to-b from-sky-50/20 via-slate-50 to-slate-50 flex items-center justify-center">
          <div className="max-w-xl mx-auto px-4 w-full">
            <div className="bg-white rounded-[2.5rem] border-2 border-sky-100/50 shadow-2xl p-8 sm:p-10 space-y-8 text-center relative overflow-hidden">
              
              {/* Header stripe */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-sky-400 to-sky-600" />
              
              {/* Success Badge */}
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>

              {/* Thanks content */}
              <div className="space-y-3">
                <span className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase">
                  Commande validée avec succès 🎉
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  Mabrouk ! Commande Reçue ! 🙏
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Merci <strong>{orderDetails?.fullName}</strong> pour votre achat. Notre équipe prépare votre colis avec soin.
                </p>
              </div>

              {/* Summary details */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-left space-y-3 text-xs sm:text-sm">
                <h4 className="font-bold text-slate-800 border-b border-slate-200/50 pb-2">Récapitulatif de la commande :</h4>
                <div className="flex justify-between text-slate-600">
                  <span>Produit :</span>
                  <span className="font-bold text-slate-900 text-right">{orderDetails?.productName}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Quantité :</span>
                  <span className="font-bold text-slate-900">{orderDetails?.quantity}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Destination :</span>
                  <span className="font-bold text-slate-900">{orderDetails?.governorat}, Tunisie 🇹🇳</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-200/50 pt-2 font-display">
                  <span>Total à payer au livreur :</span>
                  <span className="text-sky-600">{orderDetails?.totalPrice} TND</span>
                </div>
              </div>

              {/* What happens next */}
              <div className="bg-sky-50/50 rounded-2xl p-4 border border-sky-100/70 flex items-start gap-3 text-left">
                <PhoneCall className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900">Validation par téléphone obligatoire 📞</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Un de nos conseillers va vous appeler sur le <strong>{orderDetails?.phone}</strong> dans les prochaines heures pour confirmer votre adresse et valider l'envoi. Veuillez garder votre téléphone à portée de main !
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setOrderCompleted(false);
                    setOrderDetails(null);
                    setSelectedProduct(BEST_SELLERS[1]);
                  }}
                  className="w-full bg-slate-900 hover:bg-sky-600 text-white font-bold text-sm py-4 rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
                >
                  Retourner à la boutique
                </button>
                <a
                  href="https://wa.me/21699000000"
                  target="_blank"
                  className="text-xs font-bold text-emerald-600 hover:text-emerald-700 block transition-colors underline cursor-pointer"
                >
                  Une question ? Écrivez-nous sur WhatsApp
                </a>
              </div>

            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
            
            {/* Brand */}
            <div className="space-y-4">
              <span className="text-lg sm:text-xl font-black font-display tracking-tight text-white">
                Mini<span className="text-sky-500">Clim</span><span className="text-sky-400">.tn</span> 🌬️
              </span>
              <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs">
                La boutique n°1 en Tunisie pour les mini climatiseurs personnels rechargeables. Restez frais sous le soleil brûlant tunisien.
              </p>
            </div>

            {/* Quick Info Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-white tracking-wider">Nos Garanties</h4>
              <ul className="space-y-2 text-[11px] text-slate-500">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                  <span>Livraison express sur toute la Tunisie (24-48h)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                  <span>Paiement en espèces à la livraison (COD)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                  <span>Satisfait ou remboursé sous 14 jours</span>
                </li>
              </ul>
            </div>

            {/* Secure Payments and badges */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-white tracking-wider">Boutique Vérifiée</h4>
              <div className="flex items-center gap-2">
                <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] font-bold text-slate-300">Sécurisé COD</span>
                </div>
                <div className="bg-slate-800 p-2.5 rounded-xl border border-slate-700 flex items-center gap-1">
                  <Truck className="w-4 h-4 text-sky-500" />
                  <span className="text-[10px] font-bold text-slate-300">Poste Tunisienne / Express</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-600">
                Vos informations de navigation sont sécurisées.
              </p>
            </div>

          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-[10px]">
            <p>© {new Date().getFullYear()} MiniClim.tn. Tous droits réservés.</p>
            <p className="flex items-center gap-1">
              Fait avec <Heart className="w-3 h-3 text-rose-500 fill-current" /> pour un été frais en Tunisie.
            </p>
          </div>

        </div>
      </footer>

      {/* Floating & Pop Overlay widgets */}
      <StickyCTA product={selectedProduct} onClick={scrollToCheckout} />
      <WhatsAppBubble />
    </div>
  );
}
