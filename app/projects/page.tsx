"use client";
import Head from "next/head";
import { useState } from "react";
import ProjectHero from "./components/ProjectHero";
import Interior from "./components/ProjectGrid";
import Exterior from "./components/ProjectGrid2";
import Footer from "../components/footer";

export default function Project() {
  const [sortOrder, setSortOrder] = useState("interior-first");
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { key: "interior", component: <Interior /> },
    { key: "exterior", component: <Exterior /> },
  ];

  const sortedCategories =
    sortOrder === "interior-first" ? categories : [...categories].reverse();

  // ✅ Schema.org for Rich Snippet
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Portfolio",
    "name": "JASC Project Portfolio",
    "url": "https://jasc-pondicherry.com/projects",
    "description":
      "Explore JASC’s project portfolio featuring premium architecture, interior and exterior designs, and high-quality construction works based in Pondicherry.",
    "creator": {
      "@type": "Organization",
      "name": "Jackson Arch Studio and Construction",
      "alternateName": "JASC",
      "url": "https://jasc-pondicherry.com",
      "logo": "https://jasc-pondicherry.com/favicon.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pondicherry",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "India"
      }
    },
    "hasPart": [
      {
        "@type": "CreativeWork",
        "name": "Interior Projects",
        "description": "Premium interior design and architecture works by JASC in Pondicherry."
      },
      {
        "@type": "CreativeWork",
        "name": "Exterior Projects",
        "description": "Modern exterior architecture and structural designs showcasing quality and innovation."
      }
    ]
  };

  return (
    <main className="w-full overflow-x-hidden">
      <Head>
        {/* ✅ SEO Meta Tags */}
        <title>Our Projects | JASC - Premium Architecture & Construction in Pondicherry</title>
        <meta
          name="description"
          content="Explore Jackson Arch Studio and Construction (JASC)'s premium projects in Pondicherry — interior and exterior architecture, modern construction, and creative design excellence."
        />
        <meta
          name="keywords"
          content="JASC projects, Jackson Arch Studio and Construction, architecture Pondicherry, interior design, exterior architecture, premium builders, construction portfolio"
        />
        <meta name="author" content="Jackson Arch Studio and Construction" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://jasc-pondicherry.com/projects" />

        {/* ✅ Open Graph / Social Preview */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Our Projects | JASC - Premium Architecture & Construction in Pondicherry" />
        <meta
          property="og:description"
          content="Discover JASC's premium construction and architecture projects in Pondicherry — where creativity meets quality."
        />
        <meta property="og:url" content="https://jasc-pondicherry.com/projects" />
        <meta property="og:site_name" content="Jackson Arch Studio and Construction" />
        <meta property="og:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Projects | JASC - Premium Architecture & Construction in Pondicherry" />
        <meta
          name="twitter:description"
          content="Explore JASC’s architecture and construction projects — modern, aesthetic, and premium works based in Pondicherry."
        />
        <meta name="twitter:image" content="https://jasc-pondicherry.com/og-image.jpg" />

        {/* ✅ Schema.org Rich Snippet */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

     
      <ProjectHero />

      {/* ✅ Project Area with Background */}
      <div className="bg-gray-100 w-full">
        <div className="max-w-[1800px] !mx-auto px-6">
          {/* Title + Sort */}
          <section className="!pt-12">
            <h1 className="!text-3xl md:!text-6xl font-light text-center mb-10 text-teal-600 tracking-wide">
              OUR PROJECTS
            </h1>

            <div className="flex justify-end items-center gap-3 !pr-10 mb-8">
              <span className="text-gray-700 font-medium text-lg">Sort by:</span>

              {/* Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="!border !border-teal-600 !text-teal-600 !rounded-xl !px-5 !py-2.5 !pr-10 shadow-sm bg-white
                             hover:border-teal-600 hover:shadow-md
                             focus:outline-none focus:ring-2 focus:!ring-teal-600 focus:!border-teal-600
                             transition-all duration-200 cursor-pointer min-w-[180px] text-left"
                >
                  {sortOrder === "interior-first" ? "Interior First" : "Exterior First"}
                </button>

                {/* Dropdown arrow */}
                <div
                  className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-teal-600 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </div>

                {/* Dropdown menu */}
                {isOpen && (
                  <div className="absolute top-full mt-2 w-full bg-white border border-teal-500 rounded-2xl shadow-lg overflow-hidden z-10">
                    <button
                      onClick={() => {
                        setSortOrder("interior-first");
                        setIsOpen(false);
                      }}
                      className="w-full text-left !px-5 !py-3 text-teal-700 hover:bg-teal-50 transition-colors duration-150"
                    >
                      Interior First
                    </button>
                    <button
                      onClick={() => {
                        setSortOrder("exterior-first");
                        setIsOpen(false);
                      }}
                      className="w-full text-left !px-5 !py-3 text-teal-700 hover:bg-teal-50 transition-colors duration-150"
                    >
                      Exterior First
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Sorted Content */}
          <section className="pb-12">
            {sortedCategories.map((item) => (
              <div key={item.key} className="mb-12">
                {item.component}
              </div>
            ))}
          </section>
        </div>
      </div>

      
    </main>
  );
}
