"use client";

import { useState } from "react";
import { Truck, ShieldCheck, ShoppingCart, Check, Phone, ArrowRight } from "lucide-react";
import { Product } from "./Bestsellers";

interface CheckoutFormProps {
  selectedProduct: Product | null;
  onSuccess: (orderData: any) => void;
}

export const TUNISIAN_GOVERNORATS = [
  "Tunis", "Ariana", "Ben Arous", "Manouba",
  "Nabeul", "Sousse", "Monastir", "Mahdia",
  "Sfax", "Bizerte", "Béja", "Jendouba",
  "Le Kef", "Siliana", "Kairouan", "Kasserine",
  "Sidi Bouzid", "Gabès", "Medenine", "Tataouine",
  "Gafsa", "Tozeur", "Kebili", "Zaghouan"
];

export default function CheckoutForm({ selectedProduct, onSuccess }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    governorat: "Tunis",
    address: "",
  });
  
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "phone") {
      setPhoneError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number (typical Tunisian numbers are 8 digits)
    const cleanPhone = formData.phone.replace(/\s+/g, "");
    if (!/^\d{8}$/.test(cleanPhone)) {
      setPhoneError("Veuillez saisir un numéro de téléphone tunisien valide (8 chiffres).");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call to process order
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess({
        ...formData,
        quantity,
        productName: selectedProduct?.name,
        totalPrice: (selectedProduct?.price || 0) * quantity,
      });
    }, 1500);
  };

  const handleWhatsAppOrder = () => {
    if (!selectedProduct) return;
    const message = `Bonjour MiniClim, je souhaite commander :
- Produit : ${selectedProduct.name}
- Quantité : ${quantity}
- Prix total : ${selectedProduct.price * quantity} TND
- Mode de paiement : Paiement à la livraison (COD)`;
    
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/21699000000?text=${encodedText}`, "_blank");
  };

  if (!selectedProduct) {
    return (
      <div className="bg-white rounded-[2rem] border border-sky-100 p-8 text-center space-y-4 shadow-sm">
        <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800 font-display">Aucun pack sélectionné</h3>
        <p className="text-xs text-slate-500">
          Sélectionnez l'une de nos offres ci-dessus pour remplir le formulaire de livraison.
        </p>
      </div>
    );
  }

  const productPrice = selectedProduct.price;
  const totalPrice = productPrice * quantity;

  return (
    <div id="checkout-section" className="bg-white rounded-[2rem] border border-sky-100 shadow-xl overflow-hidden scroll-mt-24">
      
      {/* Soft Header */}
      <div className="bg-sky-50/50 py-4 px-6 border-b border-sky-100/50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sky-800 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          <span>Formulaire de commande direct (Paiement à la livraison)</span>
        </div>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Order Details (Left on lg) */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-lg font-bold text-slate-900 font-display border-b border-slate-100 pb-3 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-sky-600" />
            1. Récapitulatif
          </h3>
          
          <div className="bg-slate-50/50 rounded-2xl p-4 sm:p-5 border border-slate-100 space-y-4">
            
            {/* Product Summary */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white rounded-xl border border-sky-100/40 p-2 flex items-center justify-center shrink-0 shadow-xs">
                {selectedProduct.image ? (
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="object-contain max-h-full" />
                ) : (
                  <div className="w-full h-full bg-sky-50 rounded-lg flex items-center justify-center font-bold text-sky-600">❄️</div>
                )}
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{selectedProduct.name}</h4>
                <p className="text-[10px] text-sky-600 font-semibold">{selectedProduct.badge}</p>
                <span className="text-sm font-bold text-slate-800 block sm:hidden">{productPrice} TND</span>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs text-slate-400 line-through block">{selectedProduct.originalPrice} TND</span>
                <span className="text-base font-bold text-slate-900 font-display">{productPrice} TND</span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/40">
              <span className="text-xs font-bold text-slate-700">Nombre de packs :</span>
              <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-slate-50 font-bold text-slate-600 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-1 text-xs font-bold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 hover:bg-slate-50 font-bold text-slate-600 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 pt-2 border-t border-slate-200/40 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Prix pack :</span>
                <span>{productPrice} TND</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison :</span>
                <span className="text-emerald-600 font-bold">Gratuite (0 TND)</span>
              </div>
              <div className="flex justify-between text-base font-bold text-slate-900 border-t border-slate-200/40 pt-2 font-display">
                <span>Total à payer :</span>
                <span className="text-sky-600 font-black">{totalPrice} TND</span>
              </div>
            </div>

          </div>

          {/* Quick Info Badges */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <Truck className="w-5 h-5 text-sky-600 shrink-0" />
              <span>Livraison rapide à domicile sous <strong>24h à 48h</strong>.</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Garantie de satisfaction de <strong>14 jours</strong> incluse.</span>
            </div>
          </div>

        </div>

        {/* Delivery Form (Right on lg) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          
          <h3 className="text-lg font-bold text-slate-900 font-display border-b border-slate-100 pb-3 flex items-center gap-2">
            <Phone className="w-5 h-5 text-sky-600" />
            2. Coordonnées de Livraison
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Nom & Prénom */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="text-xs font-bold text-slate-700 block">
                Nom & Prénom <span className="text-rose-505 font-bold">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Ex: Ahmed Ben Ali"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-xs"
              />
            </div>

            {/* Téléphone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-bold text-slate-700 block">
                Téléphone Mobile <span className="text-rose-505 font-bold">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Ex: 98765432"
                  className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:bg-white transition-all shadow-xs ${
                    phoneError ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-sky-500"
                  }`}
                />
              </div>
              {phoneError && (
                <p className="text-[10px] text-rose-600 font-semibold">{phoneError}</p>
              )}
            </div>

            {/* Gouvernorat */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="governorat" className="text-xs font-bold text-slate-700 block">
                Gouvernorat <span className="text-rose-505 font-bold">*</span>
              </label>
              <select
                id="governorat"
                name="governorat"
                value={formData.governorat}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-xs cursor-pointer"
              >
                {TUNISIAN_GOVERNORATS.map((gov) => (
                  <option key={gov} value={gov}>
                    {gov}
                  </option>
                ))}
              </select>
            </div>

            {/* Adresse */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="address" className="text-xs font-bold text-slate-700 block">
                Adresse Complète <span className="text-rose-505 font-bold">*</span>
              </label>
              <input
                type="text"
                id="address"
                name="address"
                required
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Ex: Rue Habib Bourguiba, Cité El Ghazala"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all shadow-xs"
              />
            </div>

          </div>

          {/* Payment Method Info */}
          <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 flex items-start gap-3">
            <div className="bg-emerald-500 text-white rounded-lg p-1 shrink-0">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 leading-snug">Paiement à la Livraison (Espèces)</h4>
              <p className="text-[10px] text-slate-600 leading-normal mt-0.5">
                Vous paierez en espèces à notre livreur partenaire lors de la réception de votre colis.
              </p>
            </div>
          </div>

          {/* Actions: Confirm or WhatsApp */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-grow bg-slate-900 hover:bg-sky-600 disabled:bg-slate-400 text-white font-bold text-base px-6 py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Validation de la commande...</span>
                </>
              ) : (
                <>
                  <span>CONFIRMER MA COMMANDE</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="bg-white hover:bg-emerald-50/40 text-emerald-600 border border-emerald-250 font-bold text-xs sm:text-sm px-6 py-4 rounded-xl active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Commander par WhatsApp 💬</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
