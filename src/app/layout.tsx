import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLocale } from "@/lib/i18n";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Info SOS Mobility | Organisez votre projet de mobilité",
  description: "Préparez et suivez votre projet de mobilité internationale : projets, listes de tâches, échéances et ressources officielles.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = getLocale((await cookies()).get("locale")?.value);
  return (
    <html lang={locale}>
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen flex flex-col font-sans`}>
        <TooltipProvider><DisclaimerBanner /><Navbar /><main className="flex-grow">{children}</main><Footer /></TooltipProvider>
      </body>
    </html>
  );
}
