'use client';

import Head from 'next/head';
import AboutHero from "../about/components/AboutUsHero";
import Aboutsecond from "./components/aboutsecond";
import AboutThird from "./components/aboutthird";
import AboutFourth from "./components/aboutforth";
import AboutFifth from "./components/aboutfifth";
import AboutSixth from "./components/aboutsixth";


export default function About() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Jackson Arch Studio and Construction",
    "alternateName": "JASC",
    "url": "https://jasc-pondicherry.com/about",
    "logo": "https://jasc-pondicherry.com/favicon.png",
    "description": "Jackson Arch Studio and Construction (JASC) is a premium architecture and construction firm based in Pondicherry, specializing in high-quality construction, interior design, and project management.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pondicherry",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91 9876543210",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Tamil"]
    },
    "sameAs": [
      "https://www.facebook.com/jasc.pondicherry",
      "https://www.instagram.com/jasc.pondicherry",
      "https://www.linkedin.com/company/jasc-pondicherry"
    ]
  };

  return (
    <main>
      <Head>
        {/* ✅ SEO Meta Tags */}
        <title>About JASC | Premium Architecture & Construction in Pondicherry</title>
        <meta
          name="description"
          content="Jackson Arch Studio and Construction (JASC) is a premium architecture and construction firm based in Pondicherry. We deliver high-quality designs, sustainable projects, and modern interiors."
        />
        <meta
          name="keywords"
          content="JASC, Jackson Arch Studio and Construction, construction company Pondicherry, architecture firm Pondicherry, interior design, premium builders, modern architecture"
        />
        <meta name="author" content="Jackson Arch Studio and Construction" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://jasc-pondicherry.com/about" />

        {/* ✅ Open Graph for Social Media */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About JASC | Premium Architecture & Construction in Pondicherry" />
        <meta
          property="og:description"
          content="Learn about JASC – Jackson Arch Studio and Construction, a premium construction and architecture firm offering innovative and sustainable building solutions in Pondicherry."
        />
        <meta property="og:url" content="https://jasc-pondicherry.com/about" />
        <meta property="og:site_name" content="Jackson Arch Studio and Construction" />
        <meta property="og:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About JASC | Premium Architecture & Construction in Pondicherry" />
        <meta
          name="twitter:description"
          content="JASC is a premium construction and architecture firm based in Pondicherry. We specialize in modern design, premium interiors, and high-quality building solutions."
        />
        <meta name="twitter:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Schema for Rich Snippet */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <AboutHero />
      <Aboutsecond />
      <AboutThird />
      <AboutFourth />
      <AboutFifth />
      <AboutSixth />
    
    </main>
  );
}
