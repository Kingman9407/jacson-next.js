"use client";
import Link from 'next/link'
import ContactIcon from '../assets/ContactusB.svg'
import React from 'react'
import Image from 'next/image'
import ConstructionImg from '../assets/aboutcontact.svg'

const CenteredColumns = () => {
  return (
    <div
      className="w-full h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(to right, #F6F6E2 0%, #F6F6E2 28%, rgba(255,255,255,0.2) 38%, rgba(255,255,255,0.1) 44%, #DBFFFA 62%, #DBFFFA 100%)",
      }}
    >
      <div className="bg-teal-600 rounded-2xl shadow-xl flex flex-col lg:flex-row items-center p-6 max-w-7xl w-full">
        {/* Left Column */}
        <div className="w-full lg:w-1/2 flex justify-center items-center p-6">
          <div className="bg-white rounded-xl shadow-lg w-full h-80 flex items-center justify-center !m-10 overflow-hidden">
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
        <div className="w-full lg:w-1/2 text-white flex-1 !p-6 text-center lg:text-left">
         <h3 className="!text-3xl md:!text-4xl !font-extrabold md:!mt-2 mb-4 tracking-wide">
  PREMIUM HOME BUILDING
</h3>

<p className="mb-6 !mt-4">
  Create a home that reflects exceptional quality and timeless style. At <span className="font-bold">JASC</span>, we bring together skilled architects, designers, and construction specialists to deliver a refined home-building experience. Every detail is planned with care and crafted with precision to match your lifestyle and vision.
</p>

<p className="!mb-6">
  From concept and structure to finishing and interiors, our team works closely with you to ensure your home is built to stand out elegant, durable, and truly personal. Let’s build a space where comfort, character, and value come together beautifully.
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
