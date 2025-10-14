"use client";
import React from 'react';
import Heroimg from '../assets/HERO.png';
import Image, { StaticImageData } from 'next/image';
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import Link from 'next/link';




import appartments from "../assets/icons/appartments.svg"; // adjust the path based on your folder structure
import bussiness from "../assets/icons/bussiness.svg"; 
import farmhouse from "../assets/icons/FarmHouse.svg";
import guesthouse from "../assets/icons/GuestHouse.svg";
import homes from "../assets/icons/Homes.svg"; 
import market from "../assets/icons/Market.svg";
const Marquee = () => {
  const items = [
    { icon: homes, label: "Homes" },
    { icon: farmhouse, label: "Farm House" },
    { icon: appartments, label: "Apartments" },
    { icon: guesthouse, label: "Guest House " },
    { icon: bussiness, label: "Business Complex" },
    { icon: market, label: "Market" },

  ];

  // Repeat items to fill space
  const repeatedItems = Array(6).fill(items).flat();

  return (
    <div className="bg-teal-600 overflow-hidden relative !py-3 !my-5">
      {/* Inner border container */}
    
        {/* Wrapper for both tracks */}
        <div className="flex whitespace-nowrap text-white font-light !tracking-widest uppercase text-2xl">
          {/* First marquee track */}
          <div
            className="flex !gap-40 min-w-full"
            style={{
              animation: "marquee 25s linear infinite",
            }}
          >
            {repeatedItems.map((item, idx) => (
              <Item key={idx} icon={item.icon} label={item.label} />
            ))}
          </div>

          {/* Second track */}
          <div
            className="flex gap-40 min-w-full"
            style={{
              animation: "marquee2 25s linear infinite",
            }}
            aria-hidden="true"
          >
            {repeatedItems.map((item, idx) => (
              <Item key={`dup-${idx}`} icon={item.icon} label={item.label} />
            ))}
          </div>
     
      </div>

      {/* Inline keyframes */}
    <style jsx>{`
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-100%); }
  }
  @keyframes marquee2 {
    0% { transform: translateX(100%); }
    100% { transform: translateX(0%); }
  }

  .marquee {
    animation: marquee 25s linear infinite;
  }
  .marquee2 {
    animation: marquee2 25s linear infinite;
  }

  /* Faster on mobile */
  @media (max-width: 768px) {
    .marquee {
      animation-duration: 5s; /* faster */
    }
    .marquee2 {
      animation-duration: 5s;
    }
  }
`}</style>

    </div>
  );
};

const Item = ({ icon, label }: { icon: StaticImageData; label: string }) => (
  <div className="flex items-center gap-5">
    <Image
      src={icon}
      alt={label}
      width={28}
      height={28}
      className="pr-3 object-contain"
    />
    {label}
  </div>
);







// Custom marquee animation
const styles = `
@keyframes marquee {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}
.animate-marquee {
  display: inline-flex;
  animation: marquee 20s linear infinite;
}
`;


const MobileHero = () => {
  const textRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!textRef.current || !imgRef.current || !descRef.current || !btnRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      textRef.current,
      { x: -200, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2 }
    )
    .fromTo(
      imgRef.current,
      { x: 200, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2 },
      "-=0.9"
    )
    .fromTo(
      descRef.current,
      { x: -200, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2 },
      "-=0.9"
    )
    .fromTo(
      btnRef.current,
      { x: -200, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2 },
      "-=0.9"
    );
  }, []);

  return (
    <div className="relative min-h-[75vh] !m-1 !mt-20 rounded-2xl overflow-hidden md:hidden">
      {/* Background Layer */}
      <div
        className="absolute inset-0 z-0 rounded-2xl"
        style={{
          background: "linear-gradient(to bottom, bg-grey-100,bg-grey-100)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 px-0 pb-8 pt-[10px] flex flex-col">
        {/* Text Section */}
        <div ref={textRef} className="flex-1 pr-8 !pl-5 order-1">
          <h1 className="!text-3xl sm:!text-3xl md:!text-4xl lg:!text-4xl xl:!text-7xl !pt-10 !font-medium text-[#008080] leading-tight">
            ELEVATE YOUR LIFESTYLE
          </h1>
          <h1 className="!text-3xl sm:!text-3xl md:!text-5xl lg:!text-6xl xl:!text-7xl !mt-2 !font-medium text-[#008080] leading-tight">
            WITH LUXURY DESIGN
          </h1>
        </div>

        {/* Mobile Image */}
        <div
          ref={imgRef}
          className="block md:hidden relative z-10 w-full max-w-[400px] mx-auto mt-8 mb-8 aspect-[766/717] order-2"
        >
          <Image
            src={Heroimg}
            alt="Logo"
            fill
            className="object-contain cursor-pointer"
            sizes="(max-width: 768px) 400px"
          />
        </div>

        {/* Description */}
        <p
          ref={descRef}
          className="!text-base sm:!text-lg md:!text-xl lg:text-xl !text-[#003333] !font-regular max-w-2xl !p-2 leading-7 order-3"
        >
          Discover unparalleled architecture, construction, and interior design
          services tailored for the discerning elite. Our commitment to
          excellence ensures that every project reflects sophistication and
          style.
        </p>

        {/* Contact Us + Support Buttons */}
        <div ref={btnRef} className="!mx-auto !my-3 sm:!ml-2 !max-w-120  order-4">
          
            <div className="flex justify-between !items-center px-4 sm:px-2">
               <button className="group flex items-center gap-2 !px-6 mx-auto !py-3 !border-2 !border-teal-600 !text-teal-600 !rounded-md !hover:bg-teal-600 !hover:text-white transition-all duration-300">
                View Our Services
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          
        </div>
      </div>
    </div>
  );
};




const DesktopHero = () => {
  const textRef = useRef<HTMLDivElement | null>(null);
const imgRef = useRef<HTMLDivElement | null>(null);

 useEffect(() => {
  if (!textRef.current || !imgRef.current) return; // ✅ guard clause

  const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.1 } });
  const lines = textRef.current.querySelectorAll("h1, p");

  tl.fromTo(
    lines,
    { x: -100, opacity: 0 },
    { x: 0, opacity: 1, stagger: 0.3 }
  ).fromTo(
    imgRef.current,
    { y: 100, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.6"
  );
}, []);


  return (
    <div className="relative min-h-[70vh] !m-3 !mt-23 rounded-2xl overflow-hidden hidden md:flex justify-center">
      {/* Background Layer */}
      <div
        className="absolute inset-0 z-0 rounded-2xl"
        style={{
          background: "linear-gradient(to bottom, #f3f4f6, #f3f4f6)",
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1800px] flex items-center justify-between !px-10 !py-10 gap-1">
        {/* Text Section (65%) */}
        <div ref={textRef} className="flex-[65]">
          <h1 className="!text-5xl lg:!text-5xl xl:!text-7xl !font-light text-[#008080] leading-tight">
            ELEVATE YOUR LIFESTYLE
          </h1>
          <h1 className="!text-5xl lg:!text-5xl xl:!text-7xl !font-light text-[#008080] leading-tight">
            WITH LUXURY DESIGN
          </h1>

          <p className="!text-lg lg:!text-xl !text-[#003333] !font-regular max-w-xl !pt-8 leading-7">
            Discover unparalleled architecture, construction, and interior design services tailored for the discerning elite. Our commitment to excellence ensures that every project reflects sophistication and style.
          </p>

          {/* Buttons */}
          <div className="!mt-10">
 <button className="group flex items-center gap-2 !px-6 mx-auto !py-3 !border-2 !border-teal-600 !text-teal-600 !rounded-md !hover:bg-teal-600 !hover:text-white transition-all duration-300">
                View Our Services
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
</div>
</div>

        {/* Image Section (35%) */}
   {/* Image Section (35%) */}
<div ref={imgRef} className="flex-[35] flex justify-center items-center">
  <div className="relative w-[660px] lg:w-[792px] aspect-[766/717]">
    <Image
      src={Heroimg}
      alt="Logo"
      fill
      className="object-contain"
      sizes="(max-width: 1280px) 100vw, 792px"
    />
  </div>
</div>

      </div>
    </div>
  );
};







const Hero = () => {
  return (
    <>
      <style>{styles}</style>
      <MobileHero />
      <DesktopHero />
      <Marquee />
    </>
  );
};

export default Hero;