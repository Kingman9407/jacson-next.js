"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import images
import card1 from '../assets/card1.jpg';
import card2 from '../assets/card2.svg';
import card3 from '../assets/card3.svg';
import card4 from '../assets/card4.svg';
import card5 from '../assets/card5.svg';
import card6 from '../assets/card6.svg';

const ProjectGrid = () => {
  const cardData = [
    { 
      id: 1, 
      title: "Smart Money Solutions", 
      content: "The interior features a sleek, functional workspace built for efficiency.", 
      image: card1,
      details: {
        title: "OCEANFRONT VILLA",
        subtitle: "Our modern business space designs reflect professionalism and creativity",
        rating: 4.83,
        totalRatings: 4.83,
        tags: ["Luxury Home", "Coastal Retreat", "Modern Design"],
        location: "Pondicherry",
        scope: "Architectural Design",
        area: "14650 Sq Ft",
        status: "Completed",
        timeline: "4 Month",
        clientName: "Ashok"
      }
    },
    { 
      id: 2, 
      title: "Modern Penthouse", 
      content: "Urban luxury with breathtaking city views", 
      image: card2,
      details: {
        title: "MODERN PENTHOUSE",
        subtitle: "Urban luxury with breathtaking city views",
        rating: 4.67,
        totalRatings: 4.67,
        tags: ["Luxury Home", "Urban Living", "Penthouse"],
        location: "Chennai",
        scope: "Interior Design",
        area: "8500 Sq Ft",
        status: "In Progress",
        timeline: "6 Month",
        clientName: "Priya"
      }
    },
    { 
      id: 3, 
      title: "Garden Estate", 
      content: "Harmonious blend of nature and architecture", 
      image: card3,
      details: {
        title: "GARDEN ESTATE",
        subtitle: "Harmonious blend of nature and architecture",
        rating: 4.92,
        totalRatings: 4.92,
        tags: ["Estate", "Garden Design", "Sustainable"],
        location: "Bangalore",
        scope: "Landscape & Architecture",
        area: "25000 Sq Ft",
        status: "Completed",
        timeline: "8 Month",
        clientName: "Rajesh"
      }
    },
    { 
      id: 4, 
      title: "Contemporary Loft", 
      content: "Industrial meets modern sophistication", 
      image: card4,
      details: {
        title: "CONTEMPORARY LOFT",
        subtitle: "Industrial meets modern sophistication",
        rating: 4.75,
        totalRatings: 4.75,
        tags: ["Loft", "Industrial", "Contemporary"],
        location: "Mumbai",
        scope: "Interior Design",
        area: "5200 Sq Ft",
        status: "Planning",
        timeline: "3 Month",
        clientName: "Kavitha"
      }
    },
    { 
      id: 5, 
      title: "Beachside Resort", 
      content: "Tropical paradise with modern amenities", 
      image: card5,
      details: {
        title: "BEACHSIDE RESORT",
        subtitle: "Tropical paradise with modern amenities",
        rating: 4.89,
        totalRatings: 4.89,
        tags: ["Resort", "Hospitality", "Tropical"],
        location: "Kerala",
        scope: "Master Planning",
        area: "45000 Sq Ft",
        status: "Under Construction",
        timeline: "12 Month",
        clientName: "Resort Group"
      }
    },
    { 
      id: 6, 
      title: "Heritage Restoration", 
      content: "Preserving history with modern functionality", 
      image: card6,
      details: {
        title: "HERITAGE RESTORATION",
        subtitle: "Preserving history with modern functionality",
        rating: 4.95,
        totalRatings: 4.95,
        tags: ["Heritage", "Restoration", "Conservation"],
        location: "Jaipur",
        scope: "Restoration & Design",
        area: "18500 Sq Ft",
        status: "Completed",
        timeline: "10 Month",
        clientName: "Heritage Trust"
      }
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
