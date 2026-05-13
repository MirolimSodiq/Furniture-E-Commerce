import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Woodline Style — Premium Mebel",
    template: "%s | Woodline Style",
  },
  description:
    "Yuqori sifatli, zamonaviy va klassik mebel kolleksiyasi. Uyingizni Woodline Style bilan bezang.",
  keywords: [
    "mebel",
    "furniture",
    "divan",
    "stol",
    "shkaf",
    "premium mebel",
    "woodline",
  ],
  openGraph: {
    title: "Woodline Style — Premium Mebel",
    description: "Yuqori sifatli mebel kolleksiyasi",
    type: "website",
    locale: "uz_UZ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
