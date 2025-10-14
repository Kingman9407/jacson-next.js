"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";


import townHouse from "../assets/Frame 10.jpg";
import modernVilla from "../assets/Frame 13.jpg";
import officeSpace from "../assets/Frame 12.jpg";
import shoppingMall from "../assets/Frame 14.jpg";

interface Category {
  title: string;
  properties: number;
  image: StaticImageData;
}

const FeaturedCategories: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(1);

  const categories: Category[] = [
    { title: "TOWN HOUSE", properties: 27, image: townHouse },
    { title: "MODERN VILLA", properties: 8, image: modernVilla },
    { title: "OFFICE SPACE", properties: 14, image: officeSpace },
    { title: "SHOPPING MALL", properties: 3, image: shoppingMall },
  ];

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1800px] !mx-auto !px-4 !py-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start !mb-8 gap-6 md:gap-0">
          <div className="order-1 md:order-none">
            <h2 className="!text-4xl md:!text-5xl !font-bold text-gray-900 !mb-2">
              Featured Categories
            </h2>
            <p className="text-gray-500 !text-lg !mb-3">Exemplary Developments</p>
          </div>

          {/* Button moves below text on mobile */}
          <div className="order-2 md:order-none">
            <button className="!bg-teal-600 !hover:bg-teal-700 !text-white !px-6 !py-3 !rounded-lg flex items-center gap-2 transition-colors w-fit">
              Explore More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw,
                         (max-width: 1200px) 50vw,
                         25vw"
                  priority={index === 0}
                />
                <div className="absolute top-5 left-5">
                  <h3 className="text-2xl font-bold mb-1 text-teal-700 tracking-wide">
                    {category.title}
                  </h3>
                  <p className="text-xl text-teal-700">
                    {category.properties} Properties
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCategories;
