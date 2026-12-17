import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://super-tic-tac-toe-beta.vercel.app"),
  title: "Super jogo da velha",
  description:
    "Jogo da velha em modo sobrevivência: cada jogador mantém até três peças no tabuleiro.",
  openGraph: {
    title: "Super jogo da velha",
    description:
      "Faça uma linha de três antes que suas próprias peças saiam do jogo.",
    images: ["/media/og-image.png"],
  },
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
        <Analytics />
        {children}
      </body>
    </html>
  );
}
