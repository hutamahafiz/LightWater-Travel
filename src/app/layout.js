// ============================================================================
// ROOT LAYOUT APLIKASI WEB LIGHT WATER TOUR & TRAVEL
// ----------------------------------------------------------------------------
// Mengatur font global Google Fonts (Inter & Outfit), konfigurasi metadata SEO,
// OpenGraph media sosial, serta komponen sinkronisasi database sisi client.
// ============================================================================

import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import AmbientSpotlight from "@/components/AmbientSpotlight";
import SupabaseContentSync from "@/components/SupabaseContentSync";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});


export const metadata = {
  metadataBase: new URL("https://travel-light-water-website.vercel.app"),
  title: "Light Water Travel — Biro Perjalanan Umroh & Haji Plus Resmi Jambi",
  description: "Melayani pendaftaran jemaah Umroh & Haji Plus resmi berizin Kemenag RI dari Kota Jambi sejak 2008. Penerbangan direct Saudia & Garuda Indonesia, Hotel Pelataran Masjidil Haram.",
  keywords: ["Umroh Jambi", "Haji Plus Jambi", "Travel Umroh Jambi", "Light Water Tour", "Umroh Bintang 5", "PPIU Kemenag Jambi"],
  authors: [{ name: "Light Water Tour & Travel" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
      { url: "/apple-icon.png" },
    ],
  },
  openGraph: {
    title: "Light Water Travel — Biro Perjalanan Umroh & Haji Plus Resmi Jambi",
    description: "Melayani pendaftaran jemaah Umroh & Haji Plus resmi berizin Kemenag RI dari Kota Jambi sejak 2008. Penerbangan direct Saudia & Garuda Indonesia, Hotel Pelataran Masjidil Haram.",
    url: "https://travel-light-water-website.vercel.app",
    siteName: "Light Water Travel Jambi",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Light Water Travel Haji & Umroh Jambi",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Light Water Travel — Biro Perjalanan Umroh & Haji Plus Resmi Jambi",
    description: "Melayani pendaftaran jemaah Umroh & Haji Plus resmi berizin Kemenag RI dari Kota Jambi sejak 2008. Penerbangan direct Saudia & Garuda Indonesia, Hotel Pelataran Masjidil Haram.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#FFF7ED] text-slate-700 antialiased selection:bg-orange-500 selection:text-white">

        <SupabaseContentSync />
        <AmbientSpotlight />
        {children}
      </body>
    </html>
  );
}
