"use client";

import { useState } from 'react';
import Image from 'next/image'; // ✅ Import Next.js Image
import logo from "../assets/icons/logob.png"
import Link from "next/link"
import ContactIcon from '../assets/icons/Contactus.svg';

// Import the image file (you can place it inside /public/images/)
import contactBg from '../assets/abouthome.jpg';

const ContactDesktopForm = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, phone });
  };

  return (
    <div className=" bg-gradient-to-tr from-[#F6F6E2] to-[#DBFFFA] flex items-center justify-center p-4">
      <div className="max-w-[1800px] w-full bg-white rounded-3xl shadow-2xl overflow-hidden !mx-30 !my-10 ">
        <div className="flex flex-col lg:flex-row min-h-[600px] ">
          {/* Left Side - Image with overlay */}
          <div className="lg:w-5/5 relative">
            <Image
              src={contactBg}
              alt="Contact Background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60" /> {/* Overlay */}

            <div className="absolute inset-0 flex flex-row !p-12 lg:p-12 text-[#f5f5dc] !justify-between">
              <div className="flex flex-col h-full justify-between">
                {/* Top Section */}
                <div className='2xl:!ml-10'>
                  <h1 className="!text-3xl lg:!text-6xl !font-medium !mb-4  tracking-widest">
                    WANT TO START
                    <br />
                    <span className="!font-medium">A PROJECT?</span>
                  </h1>
                  <p className="!text-xl text-gray-200 max-w-md leading-relaxed">
                    Contact us today to transform your vision into a luxurious reality with our expert services.
                  </p>
                </div>

                {/* Contact Details - pushed to bottom */}
                <div className="mt-auto 2xl:!ml-10">
                  <h2 className="!text-5xl !font-light !mb-2 mt-3 tracking-wider">CONTACT NO:</h2>
                  <p className="!text-5xl font-light !ml-1 tracking-wider">91+ 8056544995</p>
                </div>
              </div>



              {/* Right Side - Contact Form */}
              <div className="lg:w-2/5 !p-5 lg:p-12 !mr-10 !my-15 flex flex-col justify-center bg-white rounded-2xl shadow-xl">
                {/* Logo section */}
                <div className="flex justify-center !mt-5 !mb-15">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={200}
                    height={50}
                    className=""
                  />

                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm  !font-bold text-center !mb-8 leading-relaxed !mx-5 italic ">
                  Crafting exceptional homes and contemporary work environments in Pondicherry.
                </p>

                <div className="!mx-5 !mb-5 !mt-1">
                  <Link
                    href="/contact"
                    className="hidden lg:flex items-center justify-center gap-3 !px-8 xl:!px-12 !py-4 rounded-xl cursor-pointer bg-gradient-to-r from-teal-600 to-teal-700 !text-white transition-all duration-300 hover:scale-105 hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg text-base xl:!text-xl font-semibold"
                  >
                    <Image src={ContactIcon} alt="Contact Icon" width={40} height={40} />
                    <span>Contact Us</span>
                  </Link>



                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



const ContactMobileForm = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, phone });
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#F6F6E2] to-[#DBFFFA] flex items-center justify-center p-4">
      <div className="relative !max-w-[1800px] w-full rounded-xl shadow-2xl   overflow-hidden bg-white">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={contactBg}
            alt="Contact Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" /> {/* Overlay */}
        </div>

        {/* Content ABOVE overlay */}
        <div className="relative z-10 flex flex-col min-h-[400px]">
          {/* Top Section - Image and Content */}
          <div className="!p-4 text-[#f5f5dc]">
            <div>
              <div className="mb-8">
                <h1 className="!text-4xl !font-medium mb-4 tracking-wider">
                  WANT TO START
                  <br />


                  <span className="!font-medium ">A PROJECT ?</span>
                </h1>
                <p className="!text-sm text-gray-200 max-w-md leading-tight !mt-3 !mr-5">
                  Contact us today to transform your vision into a luxurious reality with our expert services.
                </p>
              </div>
              <div className="mt-auto">
                <h2 className="!text-2xl font-light  !mt-3 tracking-wider">ADDRESS</h2>
                <p className="text-xl font-light tracking-wider">91+ 8056544995</p>
              </div>
            </div>
          </div>

          {/* Bottom Section - Contact Form */}
          <div className="lg:w-2/5 !my-3 !mx-2 flex flex-col justify-center bg-white rounded-2xl shadow-xl relative z-20">
            <div className="flex justify-center !mt-5 !mb-3 ">
              <Image src={logo} alt="Logo" width={200} height={50} />
            </div>

            <p className="text-gray-600 text-sm !font-bold text-center !mb-8 leading-relaxed !mx-5 italic">
              Crafting exceptional homes and contemporary work environments in Pondicherry.
            </p>

            <div className="!mx-5 !mb-5 !mt-1">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-3 !px-8 xl:!px-12 !py-4 rounded-xl cursor-pointer bg-gradient-to-r from-teal-600 to-teal-700 !text-white transition-all duration-300 hover:scale-105 hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg text-base xl:!text-xl font-semibold"
              >
                <Image src={ContactIcon} alt="Contact Icon" width={40} height={40} />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};



const ContactForm = () => {
  return (
    <>
      {/* Mobile Form: visible on small screens only */}
      <div className="block md:hidden">
        <ContactMobileForm />
      </div>

      {/* Desktop Form: visible on medium screens and above */}
      <div className="hidden md:block">
        <ContactDesktopForm />
      </div>
    </>
  );
};

export default ContactForm;
