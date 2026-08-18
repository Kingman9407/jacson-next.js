"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import images
import card1 from '../assets/exterior/exterior5/pe1.jpg';
import card2 from '../assets/exterior/exterior6/pf1.jpg';
import card3 from '../assets/exterior/exterior7/pg1.jpg';
import card4 from '../assets/exterior/exterior8/ph1.jpg';


const ProjectGrid = () => {
  const cardData = [
    { 
      id: 5, 
      title: "Smart Money Solutions", 
      content: "The interior features a sleek, functional workspace built for efficiency.", 
      image: card1,
    },
    { 
      id: 6, 
      title: "Modern Penthouse", 
      content: "Urban luxury with breathtaking city views", 
      image: card2,
    },
    { 
      id: 7, 
      title: "Garden Estate", 
      content: "Harmonious blend of nature and architecture", 
      image: card3,
  
      },
    { 
      id: 8, 
      title: "Contemporary Loft", 
      content: "Industrial meets modern sophistication", 
      image: card4,
     
    },
  
    
  ];

  return (
  <div className="min-h-screen bg-gray-100 p-8 flex !mb-5 justify-center">
  <div className="w-full max-w-[1800px]">
    <div className="w-full h-[4px] !mx-5 !my-6 bg-gradient-to-r from-transparent via-teal-600 to-transparent rounded-full"></div>

    
   <h2 className="!text-4xl md:!text-5xl !font-light text-center md:!text-start !mb-8 !uppercase !mx-5 md:!mx-20 !mt-8 text-teal-600">
      Exterior
    </h2>
 


    {/* Grid Container */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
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
