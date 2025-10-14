"use client";
import React, { useState, useEffect } from "react";

// Utility function for count-up animation
const useCountUp = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start: number | null = null;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [end, duration]);

  return count;
};

// ---------------------- MOBILE ----------------------
const AboutFifthMobile = () => {
  const items = ["White Town", "Lawspet", "Krishna Nager", "Auroville", "Muthialpet"];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Count-up hooks
  const years = useCountUp(5);
  const projects = useCountUp(100);
  const awards = useCountUp(30);
  const customers = useCountUp(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <div
      className="flex flex-col !pb-40"
      style={{
        background:
          "linear-gradient(to right, #F6F6E2 0%, #F6F6E2 28%, rgba(255,255,255,0.2) 38%, rgba(255,255,255,0.1) 44%, #DBFFFA 62%, #DBFFFA 100%)",
      }}
    >
      {/* Column 1 - Rotating List */}
      <div className="basis-[35%] min-h-screen flex items-center justify-center p-0">
        <div className="relative w-98 h-[450px] flex flex-col items-center justify-center overflow-hidden">
          {items.map((item, index) => {
            const offset = (index - currentIndex + items.length) % items.length;

            let style = "opacity-0 scale-50 filter blur-sm";
            if (offset === 0) style = "z-40 opacity-100 scale-150 translate-y-0 filter-none";
            else if (offset === 1) style = "z-30 opacity-90 scale-120 translate-y-24 blur-[3px]";
            else if (offset === 2) style = "z-20 opacity-70 scale-95 translate-y-48 blur-[5px]";
            else if (offset === items.length - 1)
              style = "z-30 opacity-90 scale-120 -translate-y-24 blur-[3px]";
            else if (offset === items.length - 2)
              style = "z-20 opacity-70 scale-95 -translate-y-48 blur-[5px]";

            return (
              <div
                key={index}
                className={`absolute w-68 h-20 flex items-center justify-center text-center transition-all duration-700 ease-in-out ${style}`}
              >
                <span className="text-3xl font-semibold text-gray-700">{item}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Column 2 - Stats */}
      <div className="basis-[65%] flex items-center justify-center p-8">
        <div className="grid grid-cols-2 gap-16 text-center">
          <div>
            <h3 className="!text-5xl font-bold text-teal-600">{years}+</h3>
            <p className="!text-2xl text-gray-600 mt-4">Years of Experience</p>
          </div>
          <div>
            <h3 className="!text-5xl font-bold text-teal-600">{projects}+</h3>
            <p className="!text-2xl text-gray-600 mt-4">Project Delivered</p>
          </div>
          <div>
            <h3 className="!text-5xl font-bold text-teal-600">{awards}+</h3>
            <p className="!text-2xl text-gray-600 mt-4">Award Winning</p>
          </div>
          <div>
            <h3 className="!text-5xl font-bold text-teal-600">{customers}+</h3>
            <p className="!text-2xl text-gray-600 mt-4">Satisfied Customers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------- DESKTOP ----------------------
const AboutFifthDesktop = () => {
  const items = ["White Town", "Lawspet", "Krishna Nager", "Auroville", "Muthialpet"];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Count-up hooks
  const years = useCountUp(5);
  const projects = useCountUp(100);
  const awards = useCountUp(30);
  const customers = useCountUp(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <div
      className="justify-center items-center min-h-screen flex"
      style={{
        background:
          "linear-gradient(to right, #F6F6E2 0%, #F6F6E2 28%, rgba(255,255,255,0.2) 38%, rgba(255,255,255,0.1) 44%, #DBFFFA 62%, #DBFFFA 100%)",
      }}
    >
      <div className="flex flex-row max-w-[1800px] gap-50">
        {/* Column 1 - Rotating List */}
        <div className="basis-[40%] min-h-screen flex items-center justify-center !p-6">
          <div className="relative w-98 h-[450px] flex flex-col items-center justify-center overflow-hidden">
            {items.map((item, index) => {
              const offset = (index - currentIndex + items.length) % items.length;

              let style = "opacity-0 scale-50 filter blur-sm";
              if (offset === 0) style = "z-40 opacity-100 scale-150 translate-y-0 filter-none";
              else if (offset === 1) style = "z-30 opacity-90 scale-120 translate-y-24 blur-[3px]";
              else if (offset === 2) style = "z-20 opacity-70 scale-95 translate-y-48 blur-[5px]";
              else if (offset === items.length - 1)
                style = "z-30 opacity-90 scale-120 -translate-y-24 blur-[3px]";
              else if (offset === items.length - 2)
                style = "z-20 opacity-70 scale-95 -translate-y-48 blur-[5px]";

              return (
                <div
                  key={index}
                  className={`absolute w-68 h-20 flex items-center justify-center text-center transition-all duration-700 ease-in-out ${style}`}
                >
                  <span className="!text-4xl font-semibold text-gray-700">{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2 - Stats */}
        <div className="basis-[60%] flex items-center justify-center p-8">
          <div className="grid grid-cols-2 gap-16 text-center">
            <div>
              <h3 className="!text-6xl font-bold text-teal-600">{years}+</h3>
              <p className="!text-3xl text-gray-600 mt-4">Years of Experience</p>
            </div>
            <div>
              <h3 className="!text-6xl font-bold text-teal-600">{projects}+</h3>
              <p className="!text-3xl text-gray-600 mt-4">Project Delivered</p>
            </div>
            <div>
              <h3 className="!text-6xl font-bold text-teal-600">{awards}+</h3>
              <p className="!text-3xl text-gray-600 mt-4">Award Winning</p>
            </div>
            <div>
              <h3 className="!text-6xl font-bold text-teal-600">{customers}+</h3>
              <p className="!text-3xl text-gray-600 mt-4">Satisfied Customers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------- WRAPPER ----------------------
const AboutFifth = () => {
  return (
    <>
      {/* Mobile */}
      <div className="block md:hidden">
        <AboutFifthMobile />
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        <AboutFifthDesktop />
      </div>
    </>
  );
};

export default AboutFifth;
