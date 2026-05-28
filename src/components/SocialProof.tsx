import { Star, Check } from "lucide-react";

export default function SocialProof() {
  const REVIEWS = [
    {
      name: "Faten K.",
      city: "Ariana",
      rating: 5,
      date: "Il y a 2 jours",
      text: "Wallah far9et ma3aya barcha 🔥 Dima ne5dem bih fel bureau meli 5thito ma3adech n7es bes5ana w el climatiseur yebred bel7a9 !",
      verified: true,
    },
    {
      name: "Slim A.",
      city: "Sousse",
      rating: 5,
      date: "Il y a 3 jours",
      text: "5dhitou lel gaming setup, incroyable yebred bel7a9! W o5ti 5théte wé7ed lel bit. El bruit mte3ou mouch 9oui jemla.",
      verified: true,
    },
    {
      name: "Amine M.",
      city: "Sfax",
      rating: 5,
      date: "Il y a 1 semaine",
      text: "Livraison rapide (wsalni fi 24h) w el mini clim yrawa7 3lik s5ana bel bahi. Service client sur WhatsApp dima yjewbou.",
      verified: true,
    },
    {
      name: "Meriem B.",
      city: "Tunis, El Menzah",
      rating: 4,
      date: "Il y a 1 semaine",
      text: "Idéal pour les coupures d'électricité fel lil. El batterie tched barcha (akther men 6h fi vitesse 1) w portable yasser simple.",
      verified: true,
    },
    {
      name: "Youssef T.",
      city: "Nabeul",
      rating: 5,
      date: "Il y a 2 semaines",
      text: "Dima n7otto fil karba wela nhezzo ma3aya lel 9ahwa. 5fif w ybered belgde ki tzidou chwaya thalg m3a el mé.",
      verified: true,
    },
    {
      name: "Rania G.",
      city: "Bizerte",
      rating: 5,
      date: "Il y a 2 semaines",
      text: "Super produit ! 5thit el pack duo mta3 149 TND, l'offre hatha tayara barcha w el livraison gratuit. Merci MiniClim !",
      verified: true,
    },
  ];

  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-50/50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="bg-sky-50 text-sky-850 text-xs font-bold tracking-widest px-3.5 py-1.5 rounded-full uppercase border border-sky-100">
            Avis de nos clients 🌟
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-slate-950 pt-2">
            Ce que disent nos clients en Tunisie
          </h2>
          <p className="text-sm md:text-base text-slate-500">
            Découvrez les retours réels de nos clients après utilisation lors des journées de canicule.
          </p>
        </div>

        {/* Global Rating Inline Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-12 text-center">
          <div className="flex text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-sm font-bold text-slate-900">
            Note de 4.9/5
          </span>
          <span className="text-xs text-slate-500 sm:border-l sm:border-slate-300 sm:pl-2">
            Basé sur +380 commandes validées en Tunisie
          </span>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <div 
              key={i} 
              className="bg-white rounded-[2rem] p-6 border border-sky-100/30 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400">{review.date}</span>
                </div>
                
                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed font-normal">
                  "{review.text}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{review.name}</h4>
                  <p className="text-[10px] text-slate-500">Acheteur de {review.city}</p>
                </div>
                {review.verified && (
                  <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                    Achat vérifié
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
