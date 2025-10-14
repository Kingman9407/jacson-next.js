"use client";
import React, { useEffect, useState, useRef } from 'react';
import ApartmentsImg from '../assets/Appartments.png';
import HomesImg from '../assets/Home.png';
import MarketImg from '../assets/Bussiness.png';
import Image from 'next/image';

const ServicesSection = () => {
  const [visibleImages, setVisibleImages] = useState([false, false, false]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timers = [
              setTimeout(() => setVisibleImages([true, false, false]), 100),
              setTimeout(() => setVisibleImages([true, true, false]), 400),
              setTimeout(() => setVisibleImages([true, true, true]), 700)
            ];

            return () => timers.forEach(timer => clearTimeout(timer));
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-gray-50 !py-16 !px-4 flex justify-center items-center">
      <div className="max-w-[1800px] mx-auto text-center flex flex-col items-center">
        {/* Header */}
        <h3 className="text-teal-600 !mt-5 !mb-5 font-medium tracking-widest !text-3xl">
          SERVICES WE PROVIDE
        </h3>
        <h2 className="md:text-5xl !font-bold text-gray-800 !mb-6 !text-5xl">
          Features which will build your trust back on
        </h2>
        <p className="text-gray-600 !mb-20 mx-auto text-center !text-2xl max-w-5xl">
          Our architecture design service transforms visions into reality, blending functionality with aesthetics. We create spaces that inspire and elevate your lifestyle.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-12 !pb-10">
          {[
            {
              img: ApartmentsImg,
              alt: 'Apartments',
              title: 'APARTMENTS',
              desc: ''
            },
            {
              img: HomesImg,
              alt: 'Homes and Farm Houses',
              title: 'HOMES AND FARM HOUSES',
              desc: ''
            },
            {
              img: MarketImg,
              alt: 'Market and Business Centre',
              title: 'MARKET AND BUSINESS CENTRE',
              desc: ''
            }
          ].map((item, idx) => (
            <div key={idx} className="!p-6 flex flex-col items-center text-center">
              <div
                style={{
                  opacity: visibleImages[idx] ? 1 : 0,
                  transform: visibleImages[idx] ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
                }}
              >
                <Image
                  src={item.img}
                  alt={item.alt}
                  className="max-w-30 h-40 object-cover rounded-lg mb-6"
                />
              </div>
              <h3 className="font-bold text-gray-800 !mb-10 !mt-5 !text-2xl">{item.title}</h3>
              <p className="text-gray-600 !text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;