"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const FAQS: FaqItem[] = [
    {
      q: "Combien de temps prend la livraison en Tunisie ?",
      a: "La livraison est express ! Elle prend généralement entre 24 et 48 heures. Dès que vous passez commande, notre équipe valide vos coordonnées par téléphone et expédie votre colis immédiatement.",
    },
    {
      q: "Comment se déroule le paiement ?",
      a: "Le paiement se fait 100% à la livraison (Cash on Delivery). Vous ne payez rien en ligne. Vous donnez l'argent en espèces au livreur uniquement après avoir reçu et vérifié votre produit.",
    },
    {
      q: "Y a-t-il une garantie sur les produits ?",
      a: "Oui, absolument ! Tous nos articles bénéficient d'une garantie 'Satisfait ou Remboursé' de 14 jours. De plus, notre service client est disponible sur WhatsApp 7j/7 pour vous aider en cas de problème.",
    },
    {
      q: "Quelle est l'autonomie de la batterie rechargeable ?",
      a: "Pour le ventilateur de table rechargeable et le ventilateur de cou, l'autonomie varie entre 4h et 8h d'utilisation continue selon la vitesse de soufflerie choisie. Ils se rechargent rapidement en 2-3h via un port USB standard.",
    },
    {
      q: "Est-ce que le mini climatiseur est bruyant ?",
      a: "Non, pas du tout. Tous nos gadgets utilisent des moteurs de dernière génération Brushless ultra-silencieux (niveau sonore inférieur à 30dB). C'est parfait pour réviser, travailler au bureau ou dormir paisiblement fel lil.",
    },
    {
      q: "Puis-je l'utiliser dans la voiture ou en extérieur ?",
      a: "Oui ! Tous nos climatiseurs et ventilateurs se branchent en USB. Vous pouvez donc les brancher sur la prise allume-cigare de votre voiture, sur un PC au bureau, ou sur un powerbank (batterie externe) lorsque vous êtes à la plage ou dehors.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <span className="bg-sky-50 text-sky-700 text-xs font-black tracking-widest px-3.5 py-1.5 rounded-full uppercase border border-sky-100">
            Foire Aux Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-slate-900 pt-2">
            Des questions ? On y répond ! 💬
          </h2>
          <p className="text-sm md:text-base text-slate-500">
            Nous réduisons vos incertitudes pour que vous puissiez commander en toute confiance.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i} 
                className="bg-slate-50 rounded-3xl border border-sky-50 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-sky-500 shrink-0" />
                    <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-sky-500" : ""
                    }`} 
                  />
                </button>
                
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-sky-100/50" : "max-h-0"
                  }`}
                >
                  <div className="p-6 sm:p-7 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
