"use client";

import { Flame } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-sky-600 text-white py-2 px-4 text-xs sm:text-sm font-semibold relative z-50 overflow-hidden shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <Flame className="w-4 h-4 text-amber-300 fill-amber-300" />
        <span className="tracking-wide">
          <strong>Offre Saisonnière:</strong> Livraison Express Gratuite partout en Tunisie + Paiement à la Livraison (COD) !
        </span>
      </div>
    </div>
  );
}
