"use client";

import React, { useEffect, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { gsap } from "gsap";

/* ================= ASSETS ================= */

import Heroimg from "../assets/1/h2.png";

import appartments from "../assets/icons/appartments.svg";
import bussiness from "../assets/icons/bussiness.svg";
import farmhouse from "../assets/icons/FarmHouse.svg";
import guesthouse from "../assets/icons/GuestHouse.svg";
import homes from "../assets/icons/Homes.svg";
import market from "../assets/icons/Market.svg";

/* ================= MARQUEE ================= */

const Marquee = () => {
  const items = [
    { icon: homes, label: "Homes" },
    { icon: farmhouse, label: "Farm House" },
    { icon: appartments, label: "Apartments" },
    { icon: guesthouse, label: "Guest House" },
    { icon: bussiness, label: "Business Complex" },
    { icon: market, label: "Market" },
  ];

  const repeatedItems = Array(6).fill(items).flat();

  return (
    <div className="bg-teal-600 overflow-hidden relative !py-3 !my-5">

      <div className="flex whitespace-nowrap text-white font-light tracking-widest uppercase text-2xl">

        <div
          className="flex gap-40 min-w-full"
          style={{ animation: "marquee 25s linear infinite" }}
        >
          {repeatedItems.map((item, idx) => (
            <Item key={idx} icon={item.icon} label={item.label} />
          ))}
        </div>

        <div
          className="flex gap-40 min-w-full"
          style={{ animation: "marquee2 25s linear infinite" }}
          aria-hidden="true"
        >
          {repeatedItems.map((item, idx) => (
            <Item key={`dup-${idx}`} icon={item.icon} label={item.label} />
          ))}
        </div>

      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }

        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

    </div>
  );
};

const Item = ({ icon, label }: { icon: StaticImageData; label: string }) => (
  <div className="flex items-center gap-5">
    <Image src={icon} alt={label} width={28} height={28} className="pr-3 object-contain" />
    {label}
  </div>
);

/* ================= MOBILE HERO ================= */

const MobileHero = () => {
  const textRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!textRef.current || !descRef.current || !btnRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(textRef.current, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 })
      .fromTo(descRef.current, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "-=0.8")
      .fromTo(btnRef.current, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "-=0.8");

  }, []);

  return (
    <div className="relative min-h-[80vh] mx-4 mt-22 rounded-2xl overflow-hidden md:hidden">

      {/* Background Image */}
      <Image
        src={Heroimg}
        alt="Luxury Architecture"
        fill
        priority
        className="object-cover"
      />

      {/* Vertical Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          background:
            "linear-gradient(to bottom, rgba(243,244,246,0.9) 0%, rgba(243,244,246,0.75) 20%, rgba(243,244,246,0.4) 45%, rgba(243,244,246,0.15) 70%, rgba(243,244,246,0) 90%)",
          maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)"
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-6 py-6 flex flex-col justify-top min-h-[70vh]">

        <div ref={textRef}>
          <h1 className="text-3xl font-medium text-teal-600 leading-tight">
            ELEVATE YOUR LIFESTYLE
          </h1>

          <h1 className="text-3xl font-medium text-teal-600 leading-tight mt-2">
            WITH LUXURY DESIGN
          </h1>
        </div>

        <p
          ref={descRef}
          className="text-base text-gray-700 max-w-md mt-6 leading-7"
        >
          Experience the essence of luxury in Pondicherry with elegant architecture,
          refined interiors, and bespoke construction.
        </p>

        <div ref={btnRef} className="mt-6">
          <Link
            href="/services"
            className="flex items-center gap-2 px-6 py-3 border-2 border-teal-600 text-teal-600 rounded-md hover:bg-teal-600 hover:text-white transition-all duration-300 w-fit"
          >
            View Our Services
          </Link>
        </div>

      </div>
    </div>
  );
};

/* ================= DESKTOP HERO ================= */

const DesktopHero = () => {
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    const lines = textRef.current.querySelectorAll("h1, p, a");

    tl.fromTo(
      lines,
      { x: -80, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.25 }
    );
  }, []);

  return (
    <section className="hidden md:flex relative min-h-[80vh] m-3 mt-23 rounded-2xl overflow-hidden">

      {/* IMAGE */}
      <div className="absolute right-0 top-0 h-full w-[65%]">
        <Image
          src={Heroimg}
          alt="Luxury Villa Design"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* GRADIENT */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          background:
            "linear-gradient(to right, rgba(243,244,246,0.9) 0%, rgba(243,244,246,0.75) 10%, rgba(243,244,246,0.4) 40%, rgba(243,244,246,0.1) 65%, rgba(243,244,246,0) 80%)",
          maskImage: "linear-gradient(to right, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 100%)"
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center w-full">

        <div
          ref={textRef}
          className="pl-12 xl:pl-20 2xl:pl-28 pr-8 max-w-[1100px]"
        >
          <h1 className="text-[clamp(3.5rem,5vw,6rem)] font-light text-teal-600 leading-[1.05]">
            ELEVATE YOUR LIFESTYLE
          </h1>

          <h1 className="text-[clamp(3.5rem,5vw,6rem)] font-light text-teal-600 leading-[1.05]">
            WITH LUXURY DESIGN
          </h1>

          <p className="text-[clamp(1.2rem,1.3vw,1.4rem)] text-gray-700 mt-8 leading-8 max-w-[720px]">
            Redefine luxury living in Pondicherry through timeless architecture,
            bespoke interiors, and coastal elegance.
          </p>

          <div className="mt-10">
            <Link
              href="/services"
              className="flex items-center gap-2 px-7 py-3 border-2 border-teal-700 text-teal-700 rounded-md hover:bg-teal-700 hover:text-white transition-all duration-300 w-fit"
            >
              View Our Services
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ================= HERO EXPORT ================= */

const Hero = () => {
  return (
    <>
      <MobileHero />
      <DesktopHero />
      <Marquee />
    </>
  );
};

export default Hero;