import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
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
  title: "NoisyQubits - From noisy ideas to useful software",
  description:
    "A student-led open-source collective building tools, projects, and ideas in emerging technologies.",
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
    description: "From noisy ideas to useful software.",
    type: "website",
    url: "/",
    siteName: "NoisyQubits",
  },
  twitter: {
    card: "summary_large_image",
    title: "NoisyQubits",
    description: "From noisy ideas to useful software.",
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
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
