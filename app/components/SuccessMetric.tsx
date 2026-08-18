"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import familyImg from "../assets/SuccessMetric6.png";
import livingRoomImg from "../assets/s1.jpg";
import dreamHomeImg from "../assets/s2.jpg";
import kitchenImg from "../assets/s3.jpg";

gsap.registerPlugin(ScrollTrigger);

interface MetricCardProps {
  number: string;
  label: string;
  highlight?: boolean;
}

const MetricCard = ({ number, label, highlight = false }: MetricCardProps) => {
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const endValue = parseInt(number.replace(/\D/g, ""), 10);
    const suffix = number.replace(/[0-9]/g, "");
    const element = numberRef.current;

    if (!element) return;

    const counter = { val: 0 };

    gsap.to(counter, {
      val: endValue,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
      },
      onUpdate: () => {
        if (element) {
          element.textContent = Math.floor(counter.val) + suffix;
        }
      },
    });
  }, [number]);

  const base =
    "rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl md:px-10 px-2 py-4 md:py-8 flex flex-col items-center text-center";

  const highlightClasses =
    "bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg";

  const normalClasses =
    "bg-white/80 hover:bg-white border border-gray-100 text-slate-700";

  return (
    <div className={`${base} ${highlight ? highlightClasses : normalClasses}`}>
      <div ref={numberRef} className="text-4xl md:text-5xl font-black pb-2">
        0
      </div>

      <div className="text-base md:text-lg font-medium opacity-90">
        {label}
      </div>
    </div>
  );
};

const RealEstateMetrics = () => {
  const metrics: MetricCardProps[] = [
    { number: "100+", label: "Satisfied Customers" },
    { number: "5+", label: "Years of Experience" },
    { number: "10K+", label: "Built Area (sq. ft.)" },
    { number: "110+", label: "Project Delivered", highlight: true },
  ];

  const images = [familyImg, livingRoomImg, dreamHomeImg, kitchenImg];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white flex justify-center items-center">
      <div className="max-w-[1800px] w-full mx-4 md:mx-0 p-2 md:p-14 bg-[#f5f5dc] rounded-3xl">

        {/* MOBILE */}
        <div className="md:hidden flex flex-col gap-8">

          <div className="text-center">
            <div className="text-teal-600 text-3xl font-semibold uppercase mt-3 md:mt-0 mb-3">
              SUCCESS METRICS
            </div>

            <h1 className="text-xl font-black text-slate-700">
              YOUR TRUSTED CONSTRUCTOR
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          {/* Portrait Slideshow */}
          <div className="relative w-full h-[380px] rounded-3xl overflow-hidden shadow-xl">

            {images.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt="Project Image"
                fill
                className={`object-cover transition-all duration-700 ${index === current
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                  }`}
              />
            ))}

          </div>

        </div>

        {/* DESKTOP */}
        <div className="hidden md:grid grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="flex flex-col gap-10">

            <div>
              <div className="text-teal-600 text-5xl font-semibold tracking-[3px] uppercase mb-6">
                SUCCESS METRICS
              </div>

              <h1 className="text-2xl font-black text-slate-700">
                YOUR TRUSTED CONSTRUCTOR
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {metrics.map((metric, index) => (
                <MetricCard key={index} {...metric} />
              ))}
            </div>

          </div>

          {/* RIGHT SLIDESHOW */}
          <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-xl">

            {images.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt="Project Image"
                fill
                className={`object-cover transition-all duration-700 ${index === current
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                  }`}
              />
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default RealEstateMetrics;