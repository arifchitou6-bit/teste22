import type { Metadata, Viewport } from "next";
import "./globals.css";

// Métadonnées pour le référencement Google (SEO)
export const metadata: Metadata = {
  title: "MonEntreprise | Des solutions web modernes sur-mesure",
  description: "Création de sites internet professionnels, performants et optimisés pour le référencement avec Next.js et Tailwind CSS v4.",
};

// Configuration viewport mobile
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}