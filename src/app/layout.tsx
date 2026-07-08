import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { GrainOverlay } from "@/components/shared/fx-overlays";
import { Providers } from "@/components/providers";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "TEAM X — Unité Milsim RP",
  description:
    "TEAM X — Unité milsim RP d'élite. One Team. One Mission. Rejoignez une plateforme opérationnelle complète : missions, scénarios, effectifs, recrutement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${oswald.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-background text-foreground antialiased`}
      >
        <Providers>
          {children}
          <GrainOverlay />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
