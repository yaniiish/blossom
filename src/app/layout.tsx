import type { Metadata } from "next";
import { Fraunces, Mulish } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blossom-caen.fr"),
  title: "Blossom Caen · Resto, salon de thé & bar",
  description:
    "Resto, salon de thé et bar convivial au 9 rue Gémare à Caen. Cuisine fait-maison, ambiance cosy. Ouvert du mardi au samedi.",
  openGraph: {
    title: "Blossom Caen · Resto, salon de thé & bar",
    description:
      "Resto, salon de thé et bar convivial au 9 rue Gémare à Caen. Cuisine fait-maison, ambiance cosy.",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/images/devanture.png", alt: "Devanture du restaurant Blossom à Caen" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${mulish.variable}`}>
      <head>
        {/* Sans JavaScript, on n'affiche jamais l'ecran de chargement */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: "#site-loader{display:none!important}",
            }}
          />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
