import Image from "next/image";
import Link from "next/link";
import Hero from "./components/hero";
import SecondCard from "./components/secondcard";
import ServicesSection from "./components/thirdsection";
import SuccessMatric from "./components/SuccessMetric";
import NewPortfoli from "./components/Newportfolio";
import WhyUs from "./components/whyus";
import ContactForm from "./components/homecontact";
import Footer from "./components/footer";
import Script from "next/script";

export const metadata = {
  title: "JASC – Jackson Arch Studio and Construction | Premium Architecture & Construction Studio in Puducherry",
  description:
    "JASC (Jackson Arch Studio and Construction) is a premium architecture and construction firm based in Puducherry. We specialize in modern architecture, interior designing, exterior & commercial construction services.",
  keywords: [
    "JASC",
    "Jackson Arch Studio and Construction",
    "Architecture firm Puducherry",
    "Interior design Puducherry",
    "Construction company Puducherry",
    "Exterior design services",
    "Commercial construction Puducherry",
  ],
  openGraph: {
    title: "JASC – Premium Architecture & Construction Studio in Puducherry",
    description:
      "Jackson Arch Studio and Construction (JASC) – experts in architecture, interior design, exterior design and premium construction, creating modern and sustainable spaces in Puducherry.",
    url: "https://jasc-pondicherry.com/",
    siteName: "JASC | Jackson Arch Studio and Construction",
    images: [
      {
        url: "https://jasc-pondicherry.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JASC Premium Architecture and Construction Puducherry",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://jasc-pondicherry.com/",
  },
};

export default function Home() {
  return (
    <main>


      <Hero />

      {/* Featured intro paragraph */}
      <section className=" hidden px-4 text-center mt-8">
        <p className=" text-lg md:text-xl text-gray-700">
          <strong>JASC (Jackson Arch Studio and Construction)</strong> is a{" "}
          <em>premium architecture and construction firm</em> based in
          Puducherry. We specialize in{" "}
          <strong>interior designing, exterior & commercial construction</strong>
          —bringing modern and elegant spaces to life with precision,
          craftsmanship and creativity.
        </p>
      </section>

      <SecondCard />

      <ServicesSection />

      <SuccessMatric />

      <NewPortfoli />

      <WhyUs />

      <ContactForm />


      {/* Structured Data */}
      <Script
        id="schema-jasc"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Jackson Arch Studio and Construction (JASC)",
            "alternateName": "JASC",
            "url": "https://jasc-pondicherry.com/",
            "logo": "https://jasc-pondicherry.com/logo.png",
            "description":
              "JASC (Jackson Arch Studio and Construction) is a premium architecture and construction firm based in Puducherry, offering top-notch services in modern architecture, interior designing, exterior & commercial construction.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Lawspet",
              "addressLocality": "Puducherry",
              "addressRegion": "Puducherry",
              "postalCode": "605001",
              "addressCountry": "IN",
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-81224-50867",
              "contactType": "Customer Service",
              "areaServed": "IN",
              "availableLanguage": "en",
            },
            "sameAs": [
              "https://www.facebook.com/yourpage",
              "https://www.instagram.com/yourpage",
              "https://www.linkedin.com/company/yourcompany",
            ],
            "makesOffer": [
              { "@type": "Offer", "name": "Interior Designing Services" },
              { "@type": "Offer", "name": "Exterior & Façade Design Services" },
              { "@type": "Offer", "name": "Commercial Construction Services" },
              { "@type": "Offer", "name": "3D Visualization & Building Planning" },
            ],
          }),
        }}
      />
    </main>
  );
}
