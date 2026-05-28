import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MiniClim.tn | Ra7a instantanée sous le soleil de Tunisie 🌬️",
  description: "Commandez les meilleurs mini climatiseurs et ventilateurs portables en Tunisie. Évitez la canicule et les coupures d'électricité ! Livraison gratuite, Paiement à la livraison.",
  keywords: "climatiseur portable tunisie, mini clim tunisie, ventilateur portable, ventilateur usb, climatiseur rechargeable tunisie, boutique en ligne tunisie, paiement a la livraison",
  openGraph: {
    title: "MiniClim.tn | Échappez à la canicule tunisienne ☀️",
    description: "Gadgets de refroidissement portables de qualité supérieure. Restez au frais partout - bureau, voiture, gaming, chambre.",
    type: "website",
    locale: "fr_TN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
