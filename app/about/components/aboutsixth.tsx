"use client";
import Link from 'next/link'
import ContactIcon from '../assets/ContactusB.svg'
import React from 'react'
import Image from 'next/image'
import ConstructionImg from '../assets/aboutcontact.svg'

const CenteredColumns = () => {
  return (
    <div
      className="w-full flex items-center justify-center  px-4 md:px-0 md:!mb-0"
      style={{
        background:
          "linear-gradient(to right, #F6F6E2 0%, #F6F6E2 28%, rgba(255,255,255,0.2) 38%, rgba(255,255,255,0.1) 44%, #DBFFFA 62%, #DBFFFA 100%)",
      }}
    >
      <div className="bg-teal-600 rounded-2xl shadow-xl flex flex-col lg:flex-row items-center max-w-7xl w-full my-20">
        {/* Left Column */}
        <div className="w-full lg:w-1/2 flex justify-center items-center p-6 ">
          <div className="bg-white rounded-xl shadow-lg w-full h-56 md:h-80 flex items-center justify-center md:!m-10 overflow-hidden">
            <Image
              src={ConstructionImg}
              alt="Construction Partnership"
              width={500}
              height={400}
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-1/2 text-white flex-1 p-3 md:!p-6 text-center lg:text-left">
          <h3 className="!text-2xl md:!text-4xl !font-extrabold md:!mt-2 mb-4 tracking-widest">BUILD WITH JASC</h3>
          <p className="mb-6 !mt-4 !text-sm md:!text-base">
            Looking to design and build your dream home? <span className="font-bold">JASC</span> brings together expert architects and construction professionals to turn your vision into a lasting structure. From planning to finishing, we ensure every detail reflects your style and meets the highest standards of quality.
          </p>
          <p className="!mb-6 !text-sm md:!text-base">
            Get in touch with our team to discuss your home design and construction needs. Together, we’ll create a space that’s built to inspire comfort, beauty, and value.
          </p>
          <div className="!mx-5 !mb-5 !mt-1">
            <Link
              href="/contact"
              className="flex lg:flex items-center justify-center gap-3 !px-8 xl:!px-12 !py-4 rounded-xl cursor-pointer bg-[#f5f5dc] !text-teal-600 transition-all duration-300 hover:scale-105 hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg text-base xl:!text-xl font-semibold"
            >
              <Image src={ContactIcon} alt="Contact Icon" width={40} height={40} />
              <span>Contact Us</span>
            </Link>



          </div>
        </div>

      </div>
    </div>
  )
}

export default CenteredColumns
