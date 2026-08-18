"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faBed, faShower, faUser, faCalendarAlt, faCouch } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

// ===== Local Images =====
import pa1 from "../assets/interior/interior4/pd1.jpg";
import pa2 from "../assets/interior/interior4/pd2.jpg";
import pa3 from "../assets/interior/interior4/pd3.jpg";
import pa4 from "../assets/interior/interior4/pd4.jpg";
import pa5 from "../assets/interior/interior4/pd5.jpg";
import pa6 from "../assets/interior/interior4/pd6.jpg";



import logo from "../assets/logob.png";




// ========== Components ==========

// Top Card
const VillaCard = () => {
  const title = "TONIQUE FITNESS STUDIO";
  const subtitle = "A modern gym interior featuring bold finishes, striking neon lighting, and a clean, well-planned layout that enhances both energy and functionality.";
  const tags = ["Carpentry", "Flooring", "Renovation"];
  const location = "Saram,Pondicherry";
  const scope = "Gym Interior Design";
  const area = "2800 Sq Ft";
  const status = "Completed";
  const timeline = "90 days";
  const clientName = "Michael";

  return (
    <div className="bg-teal-700 rounded-xl !p-6 !mt-20 text-white w-full mx-auto shadow-lg">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <h1 className="!text-4xl font-bold tracking-wide">{title}</h1>
          <p className="!text-teal-100 !text-lg !mt-1 !mb-4">{subtitle}</p>

          <div className="flex flex-wrap gap-2 !mb-6">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="!px-3 !py-1 rounded-xl text-xs font-medium"
                style={{ backgroundColor: "#F5F5DC", color: "#333" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 !mt-2">
            <InfoBlock label="Location" value={location} />
            <InfoBlock label="Scope" value={scope} />
            <InfoBlock label="Area" value={area} />
            <InfoBlock label="Status" value={status} />
            <InfoBlock label="Timeline" value={timeline} />
            <InfoBlock label="Client" value={clientName} />
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoBlock = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex flex-col space-y-1">
    <span className="text-teal-200 text-xs">{label}</span>
    <span className="font-medium text-sm">{value}</span>
  </div>
);

// ========== Image Gallery ==========
const ImageGallery = () => {
  const images = [pa1, pa2, pa3, pa4, pa5, pa6,];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(interval);
  }, [images]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="rounded-lg !pt-3 !my-6">
      <div className="mb-4 flex items-center justify-center bg-gray-100 rounded-lg !h-[400px] md:!h-[600px]">
        <Image
          src={images[selectedIndex]}
          alt="Main project view"
          className="max-h-full max-w-full object-contain !rounded-lg"
        />
      </div>

      <div className="relative">
        {/* Left Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Thumbnails */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 !pt-6 overflow-x-auto scrollbar-hide scroll-smooth !px-8 !pb-3"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              className={`flex-shrink-0 rounded cursor-pointer hover:opacity-80 transition-all overflow-hidden ${selectedIndex === index ? "ring-2 ring-teal-600 opacity-100" : "opacity-70"
                }`}
              style={{ width: "160px", aspectRatio: "16/9" }}
              onClick={() => setSelectedIndex(index)}
            >
              <Image src={img} alt={`Project view ${index + 1}`} className="object-cover w-full h-full" />
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-teal-600 text-white rounded-full p-2 shadow-lg hover:bg-teal-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// ========== Details ==========
const Details = () => (
  <div className="bg-[#f5f5dc] rounded-xl !mb-3">
    <h2 className="!text-xl !font-bold  !border-2 !border-white text-gray-800 overflow-hidden rounded-t-xl !p-4">
      Details
    </h2>
    <div className="grid grid-cols-5">
      <div className="!border-2 !border-white !p-3 rounded-bl-xl">
        <DetailItem icon={<FontAwesomeIcon icon={faBed} />} value="4" />
      </div>
      <div className="!border-2 !border-white !p-3">
        <DetailItem icon={<FontAwesomeIcon icon={faShower} />} value="2" />
      </div>
      <div className="!border-2 !border-white !p-3">
        <DetailItem icon={<FontAwesomeIcon icon={faCouch} />} value="2" />
      </div>
      <div className="!border-2 !border-white !p-3">
        <DetailItem icon={<FontAwesomeIcon icon={faCar} />} value="1" />
      </div>
      <div className="!border-2 !border-white !p-3 rounded-br-xl">
        <DetailItem icon={<FontAwesomeIcon icon={faCalendarAlt} />} value="2007" />
      </div>
    </div>
  </div>
);

const DetailItem = ({ icon, value }: { icon: React.ReactNode; value: string }) => (
  <div className="flex flex-col items-center">
    <div className="text-2xl mb-2">{icon}</div>
    <span className="text-lg font-bold text-gray-800">{value}</span>
  </div>
);

// ========== Description & Features ==========
const Description = () => (
  <div className="bg-[#f5f5dc] rounded-xl !mb-3">
    <h2 className="text-xl font-bold mb-4 text-gray-800 !p-4 !border-2 !border-white rounded-t-xl">Description</h2>
    <div className="!p-4 !border-2 !border-white rounded-b-xl">
      <p className="text-gray-700 mb-2">
        A modern 1450 sq ft gym interior designed with bold finishes, clean wall treatments, and striking neon lighting that adds energy and visual impact. The layout ensures smooth movement flow, making each zone—from cardio to strength training—feel open and functional. Durable materials, custom carpentry, and full-height mirrors enhance both performance and style. Completed in 45 days, the space delivers a motivating and high-intensity workout environment.
      </p>

    </div>
  </div>
);

const Features = () => {
  const features = [
    "Demolition", "Structure Stabilization", "False ceiling", "Wall paneling", "Aluminum Partion",
    "Flooring", "Furniture Work", "Air-Conditioning", "lighting", "CCTV", "Painting", "Sign Board", "Carpentry", "System Automation", "Plumbing",
  ];
  return (
    <div className="bg-[#f5f5dc] rounded-xl !mb-3">
      <h2 className="text-xl font-bold mb-4 text-gray-800 !border-2 !border-white rounded-t-xl !p-4">Works Done</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 !border-2 !border-white !p-4 rounded-b-xl">
        {features.map((f, i) => (
          <div key={i} className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-700 !pl-2">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ========== Contact Form ==========
const ContactForm = () => (
  <div className="bg-gray-100 rounded-lg !p-6 sticky top-8 shadow-md">
    <div className="flex !justify-center mb-6">
      <div className="w-16 h-16 bg-teal-200 rounded-full flex items-center justify-center shadow-sm overflow-hidden !p-1">
        <Image
          src={logo}
          alt="Logo"
          className="object-contain"
        />
      </div>
    </div>
    <h3 className="text-lg font-semibold text-gray-800 text-center !mb-3">Connect with us</h3>
    <Link href="/contact">
      <button className="w-full !bg-teal-600 !text-white !py-3 !rounded-xl shadow-md hover:bg-teal-700 transition duration-300 font-medium">
        Contact Us →
      </button>
    </Link>
  </div>
);

// ========== Main Page ==========
const ProjectPage = () => {
  return (
    <div className="min-h-screen bg-white !px-4 md:!px-8 py-8">
      <VillaCard />
      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left side (80% width on desktop) */}
        <div className="w-full lg:w-[80%] px-2 sm:px-8 space-y-8">
          <ImageGallery />
          <Details />
          <Description />
          <Features />
        </div>

        {/* Right side (20% width on desktop) */}
        <div className="w-full lg:w-[20%] !mt-4 pr-0 lg:pr-8 py-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
