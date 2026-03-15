import type { Metadata } from "next";
import { Space_Grotesk, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import NoiseOverlay from "@/components/shared/NoiseOverlay";
import CustomCursor from "@/components/shared/CustomCursor";
import Navbar from "@/components/shared/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kshitiz Bartaria — Software Engineer",
  description:
    "Building intelligent systems at the intersection of AI, security, and infrastructure.",
  openGraph: {
    title: "Kshitiz Bartaria — Software Engineer",
    description:
      "Building intelligent systems at the intersection of AI, security, and infrastructure.",
    type: "website",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <NoiseOverlay />
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
