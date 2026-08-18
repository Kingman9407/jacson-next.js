"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

import slide1 from "../assets/Slide6.jpg";
import slide2 from "../assets/Slide8.jpg";
import slide3 from "../assets/Slide3.jpg";
import slide4 from "../assets/Slide7.jpg";

const slides = [
  { image: slide1, title: "TURNING IDEAS INTO LANDMARK", label: "PIONEERING MODERN HOME CONSTRUCTION" },
  { image: slide2, title: "SMART & MODERN PROPERTY DESIGN", label: "CRAFTING PREMIUM CULINARY ENVIRONMENTS" },
  { image: slide3, title: "CRAFT MODERN LIVING SPACES", label: "ENGINEERING ELEGANT TRANSITIONS" },
  { image: slide4, title: "WE CREATE AMAZING DESIGNS", label: "DELIVERING LUXURY LIVING SPACES" },
];

interface ProjectHeroProps {
  padding?: string;
}

const ProjectHeroDesktop: React.FC<ProjectHeroProps> = ({ padding = "p-3" }) => {
  const [current, setCurrent] = useState<number>(0);
  const slideRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (slideRef.current) {
      gsap.fromTo(
        slideRef.current,
        { autoAlpha: 0, x: 100 },
        { autoAlpha: 1, x: 0, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [current]);

  return (
    <div className="hidden lg:block relative w-[calc(100%-40px)] h-[80vh] overflow-hidden z-10 !mt-25 !mx-[20px] !rounded-4xl">
      <div ref={slideRef} className="relative w-full h-full">
        <Image
          src={slides[current].image}
          alt={slides[current].label}
          fill
          className="object-cover rounded-xl"
          priority
        />
        <div
          className={`absolute inset-0 flex flex-col justify-end items-center text-white text-center ${padding}`}
        >
          <span className="!text-sm md:!text-base !font-medium !tracking-[0.3em] !uppercase !mb-2 opacity-80">
            {slides[current].label}
          </span>
          <h2 className="!text-3xl md:!text-6xl !font-extralight !leading-loose !mb-5">
            {slides[current].title}
          </h2>
          <div className="flex justify-center gap-3 !mb-5">
            {slides.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrent(index)}
                className={`block h-3 rounded-full cursor-pointer transition-all duration-300 ${index === current ? "bg-white w-6" : "bg-white/40 w-3"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectHeroMobile: React.FC<ProjectHeroProps> = ({ padding = "p-3" }) => {
  const [current, setCurrent] = useState<number>(0);
  const slideRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (slideRef.current) {
      gsap.fromTo(
        slideRef.current,
        { autoAlpha: 0, y: 50 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [current]);

  return (
    <div className="block lg:hidden relative overflow-hidden z-10 !mt-25 !mx-2 !rounded-3xl">
      <div ref={slideRef} className="relative  aspect-[16/10]">
        <Image
          src={slides[current].image}
          alt={slides[current].label}
          className="object-cover rounded-lg"
          fill
          priority
        />
        <div
          className={`absolute inset-0 flex flex-col justify-end items-center text-white text-center ${padding}`}
        >
          <span className="!text-[10px] sm:!text-xs !font-medium !tracking-[0.2em] !uppercase !mb-1 opacity-80">
            {slides[current].label}
          </span>
          <h2 className="!text-xl sm:!text-3xl !font-light !leading-snug !mb-3">
            {slides[current].title}
          </h2>
          <div className="flex justify-center gap-2 !mb-3">
            {slides.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrent(index)}
                className={`block h-2 rounded-full cursor-pointer transition-all duration-300 ${index === current ? "bg-white w-4" : "bg-white/40 w-2"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

    </div>

  );
};

// Main wrapper that renders both
const ProjectHero: React.FC<ProjectHeroProps> = (props) => {
  return (
    <>
      <ProjectHeroDesktop {...props} />
      <ProjectHeroMobile {...props} />
    </>
  );
};

export default ProjectHero;
