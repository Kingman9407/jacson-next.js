"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import images
import card1 from '../assets/interior/interior1/Interior1.jpg';
import card2 from '../assets/interior/interior2/interior2.png';
import card3 from '../assets/interior/interior3/pc3.jpg';
import card4 from '../assets/interior/interior4/pd2.jpg';


const ProjectGrid = () => {
  const cardData = [
    { 
      id: 1, 
      title: "SMART MONEY SOLUTIONS", 
      content: "The interior features a sleek, functional workspace built for efficiency.", 
      image: card1,
  
    },
    { 
      id: 2, 
      title: "BALACHANDER RESIDENCE", 
      content: "A modern residence crafted with a blend of functionality, elegance, and thoughtful detail.", 
      image: card2,
      
    },
    { 
      id: 3, 
      title: "ASWINI MURGA RESTAURANT", 
      content: "A modern restaurant interior with clean lines, warm lighting, and functional planning.", 
      image: card3,
   
    },
    { 
      id: 4, 
      title: "TONIQUE FITNESS STUDIO", 
      content: "A modern gym interior featuring bold finishes, neon lighting, and a clean, functional layout.", 
      image: card4,
     
    },

  ];

  return (
  <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
  <div className="w-full max-w-[1800px]">
    <div className="w-full h-[4px] !mx-5 !my-6 bg-gradient-to-r from-transparent via-teal-600 to-transparent rounded-full"></div>

    
    
  <h2 className="!text-4xl md:!text-5xl !font-light text-center md:!text-start !mb-8 !uppercase !mx-5 md:!mx-20 !mt-8 text-teal-600">
      Interior 
    </h2>
 


    {/* Grid Container */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 !mb-5 justify-items-center">
      {cardData.map((card) => (
        <Link
          key={card.id}
          href={`/projects/${card.id}`}
          className="w-80 lg:w-96 2xl:w-[28.8rem]"
        >
          <div className="bg-white rounded-xl shadow-lg overflow-hidden !border !border-teal-600 
                          hover:bg-teal-600 hover:text-white transform hover:scale-105 transition-all duration-500 cursor-pointer group">
            {/* Card Header with Image */}
            <div className="!m-4 rounded-xl overflow-hidden !border-2 !border-teal-600 bg-white">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Card Content */}
            <div className="!px-4 !pb-4">
              <h3 className="!text-xl !font-bold text-gray-800 group-hover:text-white transition-colors duration-500">
                {card.title}
              </h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-500">
                {card.content}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
</div>



  );
};

export default ProjectGrid;
