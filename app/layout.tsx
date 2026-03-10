import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JPSSA — Desenvolvedor Full-Stack",
  description:
    "Portfólio de JPSSA — Desenvolvedor Full-Stack especializado em React, Next.js e Node.js. Construindo produtos digitais modernos e escaláveis.",
  openGraph: {
    title: "JPSSA — Desenvolvedor Full-Stack",
    description: "Portfólio pessoal de JPSSA",
    url: "https://jpssa.dev",
    siteName: "jpssa.dev",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JPSSA — Desenvolvedor Full-Stack",
    description: "Portfólio pessoal de JPSSA",
  },
  metadataBase: new URL("https://jpssa.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
