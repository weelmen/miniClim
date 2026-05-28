import { Zap, Volume2, Wind, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  const BENEFITS = [
    {
      icon: <Zap className="w-6 h-6 text-sky-600" />,
      title: "Autonomie & Rechargeable",
      desc: "Idéal pour faire face aux coupures d'électricité d'été en Tunisie. Nos mini climatiseurs fonctionnent sur batterie rechargeable avec un simple câble USB ou Powerbank. Restez au frais même sans courant 🔌",
    },
    {
      icon: <Volume2 className="w-6 h-6 text-sky-600" />,
      title: "Ultra Silencieux (< 30dB)",
      desc: "Équipé d'un moteur de dernière génération. Profitez d'une brise fraîche et silencieuse pour réviser, travailler au bureau ou passer une nuit de sommeil paisible 🤫",
    },
    {
      icon: <Wind className="w-6 h-6 text-sky-600" />,
      title: "Fraîcheur Instantanée",
      desc: "Transformez instantanément l'air chaud en brise fraîche. Il suffit d'ajouter de l'eau froide et quelques glaçons dans le réservoir pour un refroidissement immédiat ❄️",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-sky-600" />,
      title: "Paiement à la Livraison",
      desc: "Commandez en toute sérénité. Aucun paiement en ligne requis : vous payez en espèces à l'agent de livraison uniquement après avoir reçu et vérifié votre colis chez vous 🤝",
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="bg-sky-50 text-sky-800 text-xs font-bold tracking-widest px-3.5 py-1.5 rounded-full uppercase border border-sky-100">
            Pourquoi choisir MiniClim ?
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-slate-950 pt-2">
            La solution fraîcheur idéale cet été 🇹🇳
          </h2>
          <p className="text-sm md:text-base text-slate-500">
            Conçu pour s'adapter parfaitement aux besoins des Tunisiens avec simplicité, économie et fiabilité.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {BENEFITS.map((benefit, i) => (
            <div 
              key={i} 
              className="p-6 sm:p-8 rounded-[2rem] border border-sky-100/50 bg-slate-50/50 hover:bg-sky-50/20 hover:border-sky-200/50 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-4">
                <div className="bg-sky-100/80 w-12 h-12 rounded-2xl flex items-center justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
