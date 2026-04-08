import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "VIMLA Cloud Kitchen - Premium Food Delivery",
  description: "Taste the future of cloud kitchens with VIMLA. Minimalist design, maximalist flavor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-white-off text-charcoal flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <footer className="bg-charcoal text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h3 className="font-outfit font-black text-2xl mb-4">VIMLA CLOUD KITCHEN</h3>
            <p className="text-white/60 max-w-md mx-auto mb-8 font-medium">Providing the finest cloud kitchen experience with authentic flavors and rapid delivery.</p>
            <div className="text-white/40 text-sm">© 2026 VIMLA Cloud Kitchen. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
