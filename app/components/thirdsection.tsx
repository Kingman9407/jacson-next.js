"use client";
import React, { useEffect, useState, useRef } from "react";
import ApartmentsImg from "../assets/Appartments.png";
import HomesImg from "../assets/Home.png";
import MarketImg from "../assets/Bussiness.png";
import Image from "next/image";

const ServicesSection = () => {
  const [visibleImages, setVisibleImages] = useState([false, false, false]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisibleImages([true, false, false]), 100);
            setTimeout(() => setVisibleImages([true, true, false]), 400);
            setTimeout(() => setVisibleImages([true, true, true]), 700);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const services = [
    {
      img: ApartmentsImg,
      alt: "Apartments",
      title: "APARTMENTS",
    },
    {
      img: HomesImg,
      alt: "Homes and Farm Houses",
      title: "HOMES AND FARM HOUSES",
    },
    {
      img: MarketImg,
      alt: "Market and Business Centre",
      title: "MARKET AND BUSINESS CENTRE",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gray-50 py-5 md:py-10 px-4 flex justify-center"
    >
      <div className="max-w-[1800px] mx-auto text-center flex flex-col items-center">

        {/* Header */}
        <h3 className="text-teal-600 md:mt-5 mb-5 font-medium tracking-widest text-3xl">
          SERVICES WE PROVIDE
        </h3>

        <h2 className="md:text-5xl font-bold text-gray-800 mb-6 text-2xl">
          Features which will build your trust back on
        </h2>

        <p className="text-gray-600 mb-5 mx-auto text-center text-xl max-w-5xl">
          Our architecture design service transforms visions into reality,
          blending functionality with aesthetics. We create spaces that inspire
          and elevate your lifestyle.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-12 ">

          {services.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center md:p-6 p-2">

              {/* Image Box */}
              <div
                className="w-[180px] h-[140px] flex items-center justify-center md:mb-6 mb-2"
                style={{
                  opacity: visibleImages[idx] ? 1 : 0,
                  transform: visibleImages[idx]
                    ? "translateY(0)"
                    : "translateY(30px)",
                  transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                }}
              >
                <Image
                  src={item.img}
                  alt={item.alt}
                  width={160}
                  height={120}
                  className="object-contain max-h-full max-w-full items-end"
                />
              </div>

              {/* Title (aligned height) */}
              <h3 className="font-base text-gray-800 text-2xl md:mt-4 mt-1 min-h-[60px] flex items-center justify-center">
                {item.title}
              </h3>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;