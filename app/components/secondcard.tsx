"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SecondImage from "../assets/SecondIImg.jpg";

gsap.registerPlugin(ScrollTrigger);

// ✅ Mobile Section
const MobileSecondCard = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".fade-up");

      gsap.from(elements, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="w-full flex flex-col space-y-6 m-3 mb-3 md:hidden">
      {/* Image Background */}
      <div className="relative w-full h-[80vh] rounded-none overflow-hidden">
        <Image
          src={SecondImage}
          alt="Background Mobile"
          fill
          priority
          className="object-cover object-center z-0"
          sizes="100vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70 z-10"></div>

        {/* Text Section */}
        <div className="relative z-20 text-left text-white max-w-xl !px-4 pt-16">
          <h2 className="fade-up text-center !text-[#f5f5dc] !text-xl tracking-widest font-semibold !mb-2 !mt-4">
            ABOUT US
          </h2>

          <h1 className="fade-up !text-[22px] !font-medium font-inter text-white/80 !mb-4">
            <span className="text-teal-600">Elevating Spaces</span> — Luxury Architecture, Construction, and Interior Design Expertise
          </h1>

          <ul className="list-disc list-inside space-y-3 text-base text-white/80 leading-relaxed">
            <li className="fade-up">
              With over 4.5 years of proven expertise, we craft exceptional architectural designs that reflect modern elegance and functionality.
            </li>
            <li className="fade-up">
              Our construction services ensure seamless execution, backed by a strong focus on quality and precision.
            </li>
            <li className="fade-up">
              We design sophisticated interiors that align with our clients’ unique tastes and lifestyles.
            </li>
            <li className="fade-up">
              Every project we deliver is a blend of creativity, detail, and style tailored to perfection.
            </li>
          </ul>
        </div>

        {/* Bottom Text */}
        <h1 className="fade-up absolute -bottom-6 !text-[65px] !font-black text-[#f5f5dc]/30 text-center z-20 w-full !mb-5">
          4+ YEARS
        </h1>
      </div>
    </div>
  );
};

// ✅ Desktop Section
const DesktopSecondCard = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".fade-up-desktop");

      gsap.from(elements, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="hidden md:flex flex-col m-3 mb-3">
      <div className="relative w-full h-[100vh] xl:h-[100vh] 2xl:h-[70vh] overflow-hidden rounded-none">
        <Image
          src={SecondImage}
          alt="Background Desktop"
          fill
          priority
          className="object-cover object-center z-0"
          sizes="100vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70 z-10"></div>

        {/* Main Content */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-left text-white max-w-screen-2xl !px-10">
            <h2 className="fade-up-desktop !text-[#f5f5dc] text-center !text-5xl tracking-widest font-medium !mb-6">
              ABOUT US
            </h2>

            <h1 className="fade-up-desktop !text-[50px] !font-inter text-white/80 !mb-10 !pr-30">
              <span className="text-teal-600">Elevating Spaces</span>: Luxury Architecture, Construction <br />
              And Interior Design Expertise
            </h1>

            <ul className="list-disc list-inside !space-y-6 text-lg md:text-2xl text-white/80 !mb-20 leading-relaxed">
              <li className="fade-up-desktop">
                With over 4.5 years of proven expertise, we craft exceptional architectural designs that reflect modern elegance and functionality.
              </li>
              <li className="fade-up-desktop">
                Our construction services ensure seamless execution, backed by a strong focus on quality and precision.
              </li>
              <li className="fade-up-desktop">
                We design sophisticated interiors that align with our clients’ unique tastes and lifestyles.
              </li>
              <li className="fade-up-desktop">
                Every project we deliver is a blend of creativity, detail, and style tailored to perfection.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Title */}
        <h1 className="fade-up-desktop absolute bottom-6 w-full text-center !text-[80px] !font-black text-[#f5f5dc]/30 z-30">
          4+ YEARS ON THE FIELD
        </h1>
      </div>
    </div>
  );
};

// ✅ Combined Component
const SecondCard = () => (
  <>
    <MobileSecondCard />
    <DesktopSecondCard />
  </>
);

export default SecondCard;
