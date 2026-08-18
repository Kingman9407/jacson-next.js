import type { Metadata } from "next";
import { Playfair_Display as PlayfairDisplay, Inter as InterFont } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

const playfairDisplay = PlayfairDisplay({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair"
});

const interFont = InterFont({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Pondicherry Premium Construction and Design | JASC - Jackson Arch Studio and Construction",
  description:
    "JASC offers Pondicherry premium construction and design services, including interior, exterior, and commercial building solutions with high-quality craftsmanship.",
  openGraph: {
    title: "JASC - Jackson Arch Studio and Construction",
    description: "Premium construction and design services in Pondicherry.",
    url: "https://jasc-pondicherry.com",
    siteName: "JASC",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      }
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JASC - Jackson Arch Studio and Construction",
    description: "Premium construction and design services in Pondicherry.",
    images: ["/og-image.jpg"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${interFont.variable} font-havelock antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
