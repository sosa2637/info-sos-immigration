import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Info SOS Mobility | Organisez votre projet de mobilité",
  description: "Préparez et suivez votre projet de mobilité internationale : projets, listes de tâches, échéances et ressources officielles.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col font-sans`}>
        <TooltipProvider>
          <DisclaimerBanner />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}