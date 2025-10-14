'use client';
import React from 'react';
import Image from "next/image";
import architectureImg from "../assets/service.png"; // ✅ Local image import

const ArchitectureHero = () => {
  interface Service {
    name: string;
    arrow?: boolean;
  }

  const services: Service[] = [
    { name: 'Our Service', arrow: true },
    { name: 'General Contractors', arrow: true },
    { name: 'Remodeling', arrow: true },
    { name: 'Home Builders', arrow: true },
    { name: 'Commercial', arrow: true },
    { name: 'More', arrow: true }
  ];

  return (
    <>
      {/* ---------------- MOBILE VERSION ---------------- */}
      <div className="block lg:hidden min-h-screen bg-gradient-to-br from-gray-50 to-gray-100  flex-col items-center justify-center !px-4 py-8">
        {/* Image container */}
        <div className="relative overflow-hidden shadow-2xl !mt-20 mb-6 px-3">
          <div className="relative !rounded-2xl overflow-hidden w-72 h-72 sm:w-88 sm:h-88 mx-auto">
            <Image
              src={architectureImg} // ✅ Local image used
              alt="Modern Architecture"
              fill
              priority
              className="object-cover transition-transform duration-700 ease-in-out scale-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center space-y-4 max-w-md">
          <h1 className="!text-2xl sm:text-3xl font-bold text-teal-700 leading-tight">
            BUILD THE ARCHITECTURE WITH ART AND HEART
          </h1>
          <p className="text-gray-600 text-base sm:text-lg !mb-3">
            Not only building an artistic architectural building but also understanding the function and people who will use it
          </p>
          <button className="group flex items-center gap-2 !mx-auto !px-6 !py-3 !border-2 !border-teal-600 !text-teal-600 !rounded-md hover:!bg-teal-600 hover:!text-white transition-all duration-300 !mb-3">
            Get Started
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

        {/* Services */}
        <div className="mt-8 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 space-y-2 w-full max-w-sm">
          {services.map((service, index) => (
            <button
              key={index}
              className="w-full flex items-center justify-between !px-4 !py-3 text-left text-gray-700 hover:bg-teal-50 rounded-lg transition-all duration-200 group"
            >
              <span className="!text-sm sm:text-base font-medium">{service.name}</span>
              {service.arrow && (
                <svg
                  className="w-4 h-4 text-teal-600 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ---------------- DESKTOP VERSION ---------------- */}
      <div className="hidden lg:flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 items-center justify-center">
        <div className="max-w-[1600px] w-full mx-auto !px-8 !py-16">
          <div className="grid grid-cols-2 gap-12 items-center">

            {/* Left Side */}
            <div className="!space-y-8 text-left">
              <h1 className="!text-6xl !font-bold text-teal-700 !leading-tight">
                BUILD THE ARCHITECTURE WITH ART AND HEART
              </h1>
              <p className="text-gray-600 text-lg max-w-xl">
                Not only building an artistic architectural building but also understanding the function and people who will use it
              </p>
              <button className="group flex items-center gap-2 !px-6 !py-3 !border-2 !border-teal-600 !text-teal-600 !rounded-md !hover:bg-teal-600 !hover:text-white transition-all duration-300">
                Get Started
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

            {/* Right Side */}
         <div className="relative flex justify-center">
  <div className="relative rounded-2xl overflow-hidden w-[480px] h-[480px]">
    <Image
      src={architectureImg}
      alt="Modern Architecture"
      fill
      className="object-contain"
      priority
    />
  </div>


              {/* Services */}
              <div className="absolute -right-4 top-1/2 -translate-y-[20%]">
                <div className="bg-white/95 backdrop-blur-sm !rounded-xl !shadow-xl !p-6 !space-y-2">
                  {services.map((service, index) => (
                    <button
                      key={index}
                      className="w-full flex items-center justify-between !px-4 !py-3 text-left text-gray-700 !hover:bg-teal-50 !rounded-lg !transition-all duration-200 group"
                    >
                      <span className="text-base font-medium">{service.name}</span>
                      {service.arrow && (
                        <svg
                          className="w-4 h-4 !text-teal-600 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default ArchitectureHero;
