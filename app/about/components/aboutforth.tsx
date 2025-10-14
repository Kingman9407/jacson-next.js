"use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutDesktopFourth = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set([missionRef.current, visionRef.current, valuesRef.current], {
        opacity: 0,
        y: 50
      });

      // Create timeline with ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });

      // Animate sections one by one
      tl.to(missionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      })
      .to(visionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.4')
      .to(valuesRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.4');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white min-h-screen flex items-center justify-center p-8" ref={sectionRef}>
      <div className="max-w-3xl w-full p-12 space-y-16">
        {/* Mission Section */}
        <div className="flex items-center !pt-10 !pb-10" ref={missionRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-40 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center">
              <span className="!text-3xl font-light text-gray-600">01</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center !my-3">
            <h2 className="!text-6xl !font-light text-teal-600 !mb-4 tracking-wider !ml-20 leading-7">
              MISSION
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed !ml-20">
              To deliver world-class architectural and real estate solutions that 
              blend innovation, comfort, and sustainability
            </p>
          </div>
        </div>

        {/* Vision Section */}
        <div className="flex items-center !pt-10 !pb-10" ref={visionRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-40 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center">
              <span className="!text-3xl !font-light text-gray-600">02</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center !my-3">
            <h2 className="!text-6xl !font-light text-teal-600 !mb-4 tracking-wider !ml-20 leading-7">
              VISION
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed !ml-20">
              To be the most trusted real estate brand, known for creating 
              iconic spaces that inspire lifestyles
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="flex items-center !pt-10 !pb-10" ref={valuesRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-40 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center">
              <span className="!text-3xl font-light text-gray-600">03</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center !my-3">
            <h2 className="!text-6xl !font-light text-teal-600 !mb-4 tracking-wider !ml-20 leading-7">
              VALUES
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed !ml-20">
              Trust, Quality, Innovation, Customer-Centric
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutMobileFourth = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set([missionRef.current, visionRef.current, valuesRef.current], {
        opacity: 0,
        y: 30
      });

      // Create timeline with ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });

      // Animate sections one by one
      tl.to(missionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      })
      .to(visionRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.4')
      .to(valuesRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.4');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white min-h-screen flex items-center justify-center p-8" ref={sectionRef}>
      <div className="max-w-3xl w-full !p-4">
        {/* Mission Section */}
        <div className="flex items-center mb-16 !pt-10 !pb-10" ref={missionRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-25 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center !mb-4">
              <span className="!text-4xl font-light text-gray-600">01</span>
            </div>
          </div>
          <div className="flex-1 !my-3">
            <h2 className="!text-3xl !font-light text-teal-600 !mb-4 tracking-wider !ml-7 leading-7">
              MISSION
            </h2>
            <p className="text-gray-800 text-xs leading-relaxed !ml-7">
              To deliver world-class architectural and real estate solutions that 
              blend innovation, comfort and sustainability
            </p>
          </div>
        </div>

        {/* Vision Section */}
        <div className="flex items-center mb-16 !pt-10 !pb-10" ref={visionRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-25 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center">
              <span className="!text-4xl !font-light text-gray-600">02</span>
            </div>
          </div>
          <div className="flex-1 !my-3">
            <h2 className="!text-3xl !font-light text-teal-600 !mb-4 tracking-wider  !ml-7 leading-7">
              VISION
            </h2>
            <p className="text-gray-800 text-xs leading-relaxed !ml-7">
              To be the most trusted real estate brand, known for creating 
              iconic spaces that inspire lifestyles
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="flex items-center !pt-10 !pb-10" ref={valuesRef}>
          <div className="flex-shrink-0 mr-8">
            <div className="w-25 aspect-square !border-2 !border-gray-400 rounded-full flex items-center justify-center">
              <span className="!text-4xl font-light text-gray-600">03</span>
            </div>
          </div>
          <div className="flex-1 !my-3">
            <h2 className="!text-3xl !font-light text-teal-600 !mb-4   tracking-wider !ml-7 leading-7">
              VALUES
            </h2>
            <p className="text-gray-800 text-xs leading-relaxed !ml-7">
              Trust, Quality, Innovation, Customer-Centric
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutFourth = () => {
  return (
    <>
      <div className="lg:hidden">
        <AboutMobileFourth />
      </div>
      <div className="hidden lg:block">
        <AboutDesktopFourth />
      </div>
    </>
  );
};

export default AboutFourth;