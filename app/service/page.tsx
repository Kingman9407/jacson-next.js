"use client";
import Head from "next/head";
import WhyDifferent from "./components/whyDifferent";
import ArchitectureHero from "./components/servicehero";
import ServicesSection from "./components/serviceweprovide";
import ServiceSecond from "./components/servicesecond";
import Servicewhat from "./components/servicewhatwedo";
import Servicelast from "./components/servicelast";


export default function Services() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Jackson Arch Studio and Construction",
    "alternateName": "JASC",
    "url": "https://jasc-pondicherry.com/services",
    "logo": "https://jasc-pondicherry.com/favicon.png",
    "image": "https://jasc-pondicherry.com/og-image.jpg",
    "description":
      "Jackson Arch Studio and Construction (JASC) provides premium construction and architecture services in Pondicherry. We specialize in interior design, remodeling, electrical, plumbing, roofing, and custom home building.",
    "telephone": "+91 9876543210",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Pondicherry",
      "addressLocality": "Puducherry",
      "addressRegion": "Tamil Nadu",
      "postalCode": "605001",
      "addressCountry": "IN"
    },
    "areaServed": "Pondicherry",
    "priceRange": "$$",
    "openingHours": "Mo-Sa 09:00-18:00",
    "sameAs": [
      "https://www.facebook.com/jasc.pondicherry",
      "https://www.instagram.com/jasc.pondicherry",
      "https://www.linkedin.com/company/jasc-pondicherry"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services Offered by JASC",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "General Construction",
            "description": "Complete planning, permits, and quality control for premium residential and commercial projects."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Plumbing Work",
            "description": "Professional plumbing installations, repairs, and emergency services."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Electrical Work",
            "description": "Expert wiring, panel setup, lighting design, and electrical inspections."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Remodeling & Home Transformation",
            "description": "Complete remodeling including kitchen, bathroom, and room additions with modern design."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Roofing Solutions",
            "description": "Roof installation, repairs, and material upgrades ensuring durability and style."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Home Construction",
            "description": "Tailored home construction with quality materials, modern design, and efficient execution."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial Construction",
            "description": "Business-focused construction for offices, retail spaces, and industrial facilities."
          }
        }
      ]
    }
  };

  return (
    <main>
      <Head>
        {/* ✅ SEO Meta Tags */}
        <title>Our Services | JASC - Premium Construction & Architecture in Pondicherry</title>
        <meta
          name="description"
          content="Explore JASC’s range of premium construction and architecture services in Pondicherry — including interior design, remodeling, roofing, electrical, and plumbing. Quality you can trust."
        />
        <meta
          name="keywords"
          content="construction services Pondicherry, architecture firm Pondicherry, interior design, remodeling, roofing, electrical, plumbing, custom home builders, commercial construction, JASC"
        />
        <meta name="author" content="Jackson Arch Studio and Construction" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://jasc-pondicherry.com/services" />

        {/* ✅ Open Graph Tags */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Our Services | JASC - Premium Construction & Architecture in Pondicherry"
        />
        <meta
          property="og:description"
          content="Jackson Arch Studio and Construction (JASC) offers high-quality construction, design, and renovation services in Pondicherry. Discover why we’re trusted for premium quality."
        />
        <meta property="og:url" content="https://jasc-pondicherry.com/services" />
        <meta property="og:site_name" content="Jackson Arch Studio and Construction" />
        <meta property="og:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Our Services | JASC - Premium Construction & Architecture in Pondicherry"
        />
        <meta
          name="twitter:description"
          content="Discover JASC’s premium construction, design, and renovation services in Pondicherry — crafted with quality and care."
        />
        <meta name="twitter:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Schema for Rich Snippet */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

     
      <ArchitectureHero />
      <ServiceSecond />
      <Servicewhat />
      <ServicesSection />
      <WhyDifferent />
      <Servicelast />

    </main>
  );
}
