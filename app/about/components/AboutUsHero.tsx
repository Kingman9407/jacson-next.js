"use client";
import React, { useEffect, useRef } from 'react'
import Image from "next/image";
import sampleImg from "../assets/abouthero.svg"; 
import gsap from "gsap";


const AboutMobileHero = () => {
  const textLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text lines from left to right
      gsap.fromTo(
        textLinesRef.current,
        { x: -100, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.15,
          ease: "power2.out"
        }
      );

      // Animate image from right to left
      gsap.fromTo(
        imageRef.current,
        { x: 100, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1, 
          delay: 0.6,
          ease: "power2.out"
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative flex flex-col min-h-screen bg-gray-100 overflow-hidden">
      
      {/* Gradient spreading from bottom-left */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_100%,#F6F6E2,transparent_80%),radial-gradient(circle_at_top,#F6F6E2,transparent_80%)] pointer-events-none"></div>

      {/* Text */}
      <h1 className="relative w-full !text-6xl sm:text-6xl md:text-8xl !font-extralight tracking-wider text-teal-600 leading-tight z-10 !pt-20 !px-6">
        <span ref={el => { textLinesRef.current[0] = el }} className="block">TURNING</span>
        <span ref={el => { textLinesRef.current[1] = el }} className="block">VISION</span>
        <span ref={el => { textLinesRef.current[2] = el }} className="block">INTO</span>
        <span ref={el => { textLinesRef.current[3] = el }} className="block">REALITY</span>
      </h1>

      {/* Image */}
      <div ref={imageRef} className="relative w-full z-10">
        <Image
          src={sampleImg}
          alt="Vision example"
          width={1200} 
          height={600}
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  )
}


const AboutDesktopHero = () => {
  const textLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text lines from left to right
      gsap.fromTo(
        textLinesRef.current,
        { x: -100, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.15,
          ease: "power2.out"
        }
      );

      // Animate image from right to left
      gsap.fromTo(
        imageRef.current,
        { x: 100, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1, 
          delay: 0.6,
          ease: "power2.out"
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-gray-100 overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_100%,#F6F6E2,transparent_80%),radial-gradient(circle_at_top,#F6F6E2,transparent_80%)] pointer-events-none"></div>

      {/* Content Container */}
      <div className="relative z-10 flex !p-20 px- flex-col lg:flex-row items-center justify-between w-full !max-w-[1800px] px-8 sm:px-16 md:px-24 gap-30">

        {/* Text */}
        <h1 className="text-center lg:text-left text-6xl sm:!text-7xl lg:!text-9xl leading-tight !font-thin text-teal-600">
          <span ref={el => { textLinesRef.current[0] = el }} className="block">TURNING</span>
          <span ref={el => { textLinesRef.current[1] = el }} className="block">VISION</span>
          <span ref={el => { textLinesRef.current[2] = el }} className="block">INTO</span>
          <span ref={el => { textLinesRef.current[3] = el }} className="block">REALITY</span>
        </h1>

        {/* Image */}
        <div ref={imageRef} className="relative flex justify-center lg:justify-end">
          <Image
            src={sampleImg}
            alt="Vision example"
            width={600}
            height={400}
            className="rounded-lg object-cover"
          />
        </div>
      </div>

    </section>
  )
}

const AboutUsHero = () => {
  return (
    <>
  {/* Mobile Form: visible on small screens only */}
      <div className="block md:hidden">
        <AboutMobileHero />
      </div>

      {/* Desktop Form: visible on medium screens and above */}
      <div className="hidden md:block">
        <AboutDesktopHero />
      </div>
  </>
  )
}

export default AboutUsHero