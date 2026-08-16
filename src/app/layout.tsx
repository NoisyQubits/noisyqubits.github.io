import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noisyqubits.github.io"),
  title: "NoisyQubits — A Beautiful Kind of Noise",
  description:
    "An open-source collective cultivating curious questions into useful software—slowly, openly, and with care.",
  keywords: [
    "open source",
    "student collective",
    "artificial intelligence",
    "quantum computing",
    "systems engineering",
  ],
  authors: [{ name: "NoisyQubits" }],
  openGraph: {
    title: "NoisyQubits",
    description: "Curiosity, carefully cultivated. Software, openly shared.",
    type: "website",
    url: "/",
    siteName: "NoisyQubits",
  },
  twitter: {
    card: "summary_large_image",
    title: "NoisyQubits",
    description: "Curiosity, carefully cultivated. Software, openly shared.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${sourceSerif.variable}`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
