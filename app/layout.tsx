import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Tuki Tuky | Sandwiches y completos con sabor chileno",
    template: "%s | Tuki Tuky",
  },
  description:
    "Tuki Tuky sirve sandwiches, completos, papas fritas y snacks con sabor chileno en Av. Oriente #2332.",
  keywords: [
    "Tuki Tuky",
    "sandwiches",
    "completos",
    "comida chilena",
    "restaurant",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${manrope.variable} ${bebasNeue.variable} bg-background text-foreground antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
