"use client";
import React from "react";
import Image from "next/image";

// ✅ Import local images
import ConstructionImg from "../assets/general.jpg";
import RemodelingImg from "../assets/remodeling.jpg";
import PlumbingImg from "../assets/plumbing.jpg";
import RoofingImg from "../assets/roofing.jpg";
import InteriorImg from "../assets/bussiness.jpg";
import CustomInteriorImg from "../assets/design.jpg";
import ElecticalImg from "../assets/electrical.jpg";

const ServicesSection: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white !py-12 md:!py-20 !px-3 md:!px-6 lg:!px-8 flex justify-center">
      <div className="w-full max-w-[1800px]">
        {/* Header */}
        <div className="text-center !mb-12 md:!mb-16">
          <h2 className="!text-xl md:!text-2xl !font-semibold text-teal-600 tracking-widest uppercase !mb-3 md:!mb-4">
            Services We Provide
          </h2>
          <h1 className="!text-3xl md:!text-4xl lg:!text-5xl !font-bold text-gray-900 !mb-4 md:!mb-6">
            Features which will build your trust back on
          </h1>
          <p className="!text-base md:!text-lg text-gray-600 !max-w-4xl !mx-auto leading-relaxed">
            Our architecture design service transforms visions into reality,
            blending functionality with aesthetics. We create spaces that
            inspire and elevate your lifestyle.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-5 md:gap-8 h-full">
            {/* Card 1 */}
            <div className="relative overflow-hidden rounded-2xl group cursor-pointer w-full h-[360px] md:h-full">

              <Image
                src={ConstructionImg}
                alt="General Construction"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />
              <div className="absolute inset-0 flex flex-col justify-start !p-5 md:!p-20 text-white">
                <span className="!text-lg md:!text-2xl font-semibold text-gray-300 !mb-2 md:!mb-6 uppercase tracking-wide">
                  General
                </span>
                <h3 className="!text-2xl md:!text-5xl !font-bold !mb-4 md:!mb-6 uppercase">
                  General Construction
                </h3>
                <ul className="!space-y-1 md:!space-y-4 !text-lg  md:!text-3xl md:!mb-10 uppercase">
                  <li>• Planning</li>
                  <li>• Permits</li>
                  <li>• Quality Control</li>
                </ul>
              </div>
            </div>

            {/* Two Small Cards */}
            <div className="flex flex-row gap-3 md:gap-6">
              {/* Card 1 */}
              <div className="flex-1 relative overflow-hidden rounded-lg group cursor-pointer h-[360px] md:h-[420px]">
                <Image
                  src={PlumbingImg}
                  alt="Home Transformation"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 transition-all duration-300" />
                <div className="absolute inset-0 !p-4 md:!p-8 flex flex-col justify-start text-white">
                  <span className="!text-lg md:!text-xl !font-semibold text-gray-300 !mb-2 uppercase">
                    Plumbing
                  </span>
                  <h3 className="!text-xl md:!text-3xl !font-bold !mb-4 uppercase">
                    Plumbing Work
                  </h3>
                  <ul className="!space-y-2 !text-sm md:!text-xl !mb-5 uppercase">
                    <li>• Installing</li>
                    <li>• Repairs</li>
                    <li>• Emergency Service</li>
                  </ul>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex-1 relative overflow-hidden rounded-lg group cursor-pointer h-[360px] md:h-[420px]">
                <Image
                  src={ElecticalImg}
                  alt="Garden Makeover"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 transition-all duration-300" />
                <div className="absolute inset-0 !p-4 md:!p-8 flex flex-col justify-start text-white">
                  <span className="!text-lg md:!text-xl !font-semibold text-gray-300 !mb-2 uppercase">
                    Electrician
                  </span>
                  <h3 className="!text-xl md:!text-3xl !font-bold !mb-4 uppercase">
                    Electrical Work
                  </h3>
                  <ul className="!space-y-2 !text-sm  md:!text-xl !mb-5 uppercase">
                    <li>• Wiring</li>
                    <li>• Panels</li>
                    <li>• Lighting</li>
                    <li>• Inspection</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-between gap-8 h-full">
            {/* Medium Card */}
            <div className="relative overflow-hidden rounded-lg group cursor-pointer h-[380px] md:h-[440px]">
              <Image
                src={RemodelingImg}
                alt="Home transformation"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 transition-all duration-300" />
              <div className="absolute inset-0 !p-6 md:!p-10 flex flex-col justify-top text-white">
                <span className="!text-lg md:!text-2xl !font-semibold text-gray-300 !mb-2 md:!mb-4 uppercase">
                  Remodeling
                </span>
                <h3 className="!text-xl md:!text-4xl !font-bold !mb-4 uppercase">
                  Home Transformation
                </h3>
                <ul className="!space-y-2 !text-lg md:!text-2xl !mb-3 uppercase">
                  <li>• Kitchen</li>
                  <li>• Bathroom</li>
                  <li>• Room Additions</li>
                </ul>
              </div>
            </div>

            {/* Two Smaller Cards */}
            <div className="flex flex-row gap-3 md:gap-6">
              {[
                {
                  title: "Roofing Solutions",
                  category: "Roofing",
                  items: ["Installation", "Repairs", "Materials"],
                  image: RoofingImg,
                },
                {
                  title: "Business Construction",
                  category: "Commercial",
                  items: ["Office", "Retail", "Industrial"],
                  image: InteriorImg,
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="flex-1 relative overflow-hidden rounded-lg group cursor-pointer h-[360px] md:h-[420px]"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 transition-all duration-300" />
                  <div className="absolute inset-0 !p-4 md:!p-8 flex flex-col justify-start text-white">
                    <span className="!text-lg md:!text-xl !font-semibold text-gray-300 !mb-2 uppercase">
                      {card.category}
                    </span>
                    <h3 className="!text-xl md:!text-3xl !font-bold !mb-4 uppercase">
                      {card.title}
                    </h3>
                    <ul className="!space-y-2 !text-sm md:!text-xl !mb-5 uppercase">
                      {card.items.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Taller Card */}
            <div className="relative overflow-hidden rounded-lg group cursor-pointer h-[360px] md:h-[520px]">
              <Image
                src={CustomInteriorImg}
                alt="Custom Interiors"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 transition-all duration-300" />
              <div className="absolute inset-0 !p-6 md:!p-10 flex flex-col justify-start text-white">
                <span className="!text-xl  md:!text-2xl !font-semibold text-gray-300 !mb-2 md:!mb-4 uppercase">
                  Custom Home Construction
                </span>
                <h3 className="!text-2xl md:!text-4xl !font-bold !mb-4 md:!mb-6 uppercase">
                  Home builders
                </h3>
                <ul className="!space-y-2 !text-xl !mb-3 uppercase">
                  <li>• Design </li>
                  <li>• Quality Materials</li>
                  <li>• Efficiency</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
