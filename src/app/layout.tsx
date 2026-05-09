import type { Metadata } from "next";
import { Playfair_Display, Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";
import AnnouncementBar from "@/components/announcement-bar";
import WelcomePopup from "@/components/welcome-popup";
import CookieBanner from "@/components/cookie-banner";
import MarketingToasts from "@/components/marketing-toasts";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  title: {
    default: "Salon Céline · Coiffure, Esthétique & Onglerie à Bagnolet",
    template: "%s · Salon Céline Paris",
  },
  description:
    "Salon de beauté à Bagnolet (93170). Coiffure, esthétique, onglerie. 155 Rue Robespierre. Ouvert 7j/7 de 10h à 19h. Réservez en ligne.",
  keywords: [
    "salon de beauté Bagnolet",
    "coiffeur Bagnolet",
    "esthéticienne Bagnolet",
    "manucure Bagnolet",
    "salon Robespierre",
    "Salon Céline Paris",
    "coiffure 93170",
    "onglerie 93",
    "lissage brésilien Bagnolet",
    "balayage Bagnolet",
  ],
  authors: [{ name: "Salon Céline" }],
  creator: "Salon Céline",
  metadataBase: new URL("https://salon-celine.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://salon-celine.fr",
    title: "Salon Céline · Coiffure, Esthétique & Onglerie",
    description:
      "Votre nouveau salon de beauté à Bagnolet. Coiffure, esthétique, onglerie. Ouvert 7j/7.",
    siteName: "Salon Céline",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salon Céline · Coiffure, Esthétique & Onglerie",
    description: "Votre nouveau salon de beauté à Bagnolet. Ouvert 7j/7.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Chatbot />
        <MarketingToasts />
        <WelcomePopup />
        <CookieBanner />
      </body>
    </html>
  );
}
