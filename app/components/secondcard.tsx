"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import aboutImg from "../assets/aboutus2.jpg";

gsap.registerPlugin(ScrollTrigger);

// ---------------- MOBILE ----------------
const MobileAboutSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".fade-up");

      gsap.from(elements, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="w-full bg-gray-100 py-12 px-4 md:hidden">
      <div className="max-w-xl mx-auto">

        {/* IMAGE */}
        <div className="fade-up w-full mb-8 flex justify-center">
          <Image
            src={aboutImg}
            alt="About Us"
            width={800}
            height={600}
            className="w-full h-auto rounded-lg"
            priority
          />
        </div>

        {/* CONTENT */}
        <div className="space-y-6">

          <h2 className="fade-up text-teal-600 text-xl tracking-widest font-semibold uppercase text-center">
            About Us
          </h2>

          <h1 className="fade-up text-2xl font-semibold text-gray-900">
            Elevating Spaces with Expert Design
          </h1>

          <p className="fade-up text-gray-700 mb-4 text-lg">
            With over 4.5 years of proven expertise, we craft exceptional architectural designs...
          </p>

          <ul className="space-y-3 text-gray-700 leading-snug">

            <li className="fade-up flex items-start text-sm">
              <span className="text-teal-600 mr-2">✓</span>
              <span>
                Smooth construction execution with precise planning and reliable structural performance.
              </span>
            </li>

            <li className="fade-up flex items-start text-sm">
              <span className="text-teal-600 mr-2">✓</span>
              <span>
                Refined interior designs that blend style and function to elevate spaces.
              </span>
            </li>

            <li className="fade-up flex items-start text-sm">
              <span className="text-teal-600 mr-2">✓</span>
              <span>
                Creative and technical expertise delivering modern results shaped to your vision.
              </span>
            </li>

          </ul>

        </div>
      </div>
    </div>
  );
};

// ---------------- DESKTOP ----------------
const DesktopAboutSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".fade-up-desktop");

      gsap.from(elements, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="hidden md:block w-full bg-gray-100 py-20 px-8">

      <div className="max-w-[1600px] mx-auto">

        <h2 className="fade-up-desktop text-teal-600 text-5xl tracking-widest font-semibold uppercase text-center mb-10">
          About Us
        </h2>

        <div className="grid grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <div className="fade-up-desktop flex justify-center">
            <Image
              src={aboutImg}
              alt="About Us"
              width={900}
              height={700}
              className="rounded-lg max-w-full h-auto items-end"
              priority
            />
          </div>

          {/* CONTENT */}
          <div className="space-y-6">

            <h1 className="fade-up-desktop text-5xl font-semibold text-gray-900 leading-tight">
              Elevating Spaces with Expert Design
            </h1>

            <p className="fade-up-desktop text-3xl text-gray-500">
              With over 5 years of proven expertise, we craft exceptional architectural designs
            </p>

            <ul className="space-y-5 text-xl text-gray-700">

              <li className="fade-up-desktop flex items-start">
                <span className="text-teal-600 text-2xl mr-4">✓</span>
                <span>
                  Our construction services ensure smooth project execution with precise
                  planning and reliable structural performance.
                </span>
              </li>

              <li className="fade-up-desktop flex items-start">
                <span className="text-teal-600 text-2xl mr-4">✓</span>
                <span>
                  We create refined interior designs that balance style and functionality,
                  transforming spaces into inspiring environments.
                </span>
              </li>

              <li className="fade-up-desktop flex items-start">
                <span className="text-teal-600 text-2xl mr-4">✓</span>
                <span>
                  Every project combines creativity with technical expertise, ensuring
                  modern outcomes tailored to your unique vision.
                </span>
              </li>

            </ul>

            <p className="fade-up-desktop text-gray-300 font-bold text-5xl pt-4">
              5+ Years of Excellence in the Field
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};

// ---------------- MAIN ----------------
const SimpleAboutSection = () => {
  return (
    <>
      <MobileAboutSection />
      <DesktopAboutSection />
    </>
  );
};

export default SimpleAboutSection;