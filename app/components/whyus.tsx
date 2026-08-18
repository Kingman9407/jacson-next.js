"use client";
import React from 'react';
import Image from 'next/image';
import whyus from '../assets/whyus.svg';

/* -------- Mobile Section -------- */
const PremiumServicesMobile = () => (
  <section className="bg-gradient-to-r from-[#F6F6E2] to-[#DBFFFA] md:py-12 py-6 md:px-6 px-4 block lg:hidden">
    <div className="max-w-full mx-auto space-y-10">

      {/* Content */}
      <div className="space-y-6 text-center">
        <p className="!text-4xl text-teal-600 !font-light tracking-wider uppercase !pb-4 md:!pt-20 pt-5">
          Why We
        </p>
        <h2 className="!text-3xl font-bold text-gray-900 leading-tight">
          Why <span className="text-teal-600">Choose Our</span>
          <br />
          <span className="text-teal-600">Premium Services?</span>
        </h2>

        <p className="!text-base text-gray-600 leading-relaxed !pt-4">
          With years of expertise, we deliver architectural and design solutions
          of unmatched quality. Every project blends functionality with elegance,
          reflecting sophistication and the unique vision of each client.
        </p>

        {/* Image */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-sm h-95">
            <Image
              src={whyus}
              alt="Premium design building"
              fill
              className="object-cover rounded-lg"
              sizes="100vw"
              priority
            />
          </div>
        </div>

        {/* Features Inline */}
        <div className="grid !grid-cols-2 !gap-4 !pt-14 !pb-6">
          <div className="!space-y-1">
            <h3 className="!text-base !font-semibold text-gray-900 !pb-2">Expertise</h3>
            <p className="!text-sm text-gray-600 leading-tight !pl-2">
              Our team consists of industry leaders, with a proven track record of success.
            </p>
          </div>

          <div className="!space-y-1">
            <h3 className="!text-base !font-semibold text-gray-900 !pb-2">Quality</h3>
            <p className="!text-sm text-gray-600 leading-tight !pr-2">
              We prioritize quality in every detail, ensuring satisfaction from concept to completion.
            </p>
          </div>
          <div className="!space-y-1">
            <h3 className="!text-base !font-semibold text-gray-900 !pb-2">Innovation</h3>
            <p className="!text-sm text-gray-600 leading-tight">
              We embrace cutting-edge technologies to deliver forward-thinking solutions.
            </p>
          </div>
          <div className="!space-y-1">
            <h3 className="!text-base !font-semibold text-gray-900 !pb-2">Sustainability</h3>
            <p className="!text-sm text-gray-600 leading-tight">
              Our processes are designed to minimize environmental impact
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* -------- Desktop Section -------- */
const PremiumServicesDesktop = () => (
  <section className="bg-gradient-to-r from-[#F6F6E2] to-[#DBFFFA] !py-16 !px-8 hidden lg:flex justify-center items-center ">

    <div className="max-w-[1800px] mx-auto grid grid-cols-2 gap-12 items-center !px-20">


      {/* Content */}
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="!text-5xl text-teal-600 !font-light tracking-wider uppercase !pb-7">
            Why We
          </p>
          <h2 className="!text-5xl font-bold text-gray-900 leading-tight">
            Why <span className="text-teal-600">Choose Our</span>
            <br />
            <span className="text-teal-600">Premium Services?</span>
          </h2>
        </div>

        <p className="!text-xl text-gray-600 leading-relaxed max-w-full !pt-7 !pb-5">
          With years of expertise, we deliver architectural and design solutions
          of unmatched quality for clients. Every project blends functionality with elegance,
          reflecting sophistication and the unique vision of each client.
        </p>

        {/* Features Inline */}
        <div className="grid grid-cols-2 gap-8 pt-4">
          <div className="space-y-3">
            <h3 className="!text-lg !font-semibold text-gray-900 !pb-3">Expertise</h3>
            <p className="!text-lg text-gray-600 leading-relaxed">
              Our team consists of industry leaders, with a proven track record of success.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="!text-lg !font-semibold text-gray-900 !pb-3">Quality Commitment</h3>
            <p className="!text-lg text-gray-600 leading-relaxed">
              We prioritize quality in every detail, ensuring satisfaction from concept to completion.
            </p>
          </div>

          {/* New Row */}
          <div className="space-y-3">
            <h3 className="!text-lg !font-semibold text-gray-900 !pb-3">Innovation</h3>
            <p className="!text-lg text-gray-600 leading-relaxed">
              We embrace cutting-edge technologies to deliver forward-thinking solutions.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="!text-lg !font-semibold text-gray-900 !pb-3">Sustainability</h3>
            <p className="!text-lg text-gray-600 leading-relaxed">
              Our processes are designed to minimize environmental impact
            </p>
          </div>
        </div>
      </div>


      {/* Image */}
      <div className="flex justify-end">
        <div className="relative w-full max-w-lg h-140 transform scale-105">
          <Image
            src={whyus}
            alt="Premium design building"
            fill
            className="object-cover rounded-lg"
            sizes="(max-width: 1200px) 50vw, 33vw"
            priority
          />
        </div>
      </div>

    </div>
  </section>
);

const PremiumServicesSection = () => {
  return (
    <>
      <PremiumServicesMobile />
      <PremiumServicesDesktop />
    </>
  );
};

export default PremiumServicesSection;
