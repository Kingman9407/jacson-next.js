"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import zoom from "../assets/zoomin.svg";

const AboutThird: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const handleScroll = () => {
      const section = document.getElementById("zoom-section");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll progress while section is in view
      const progress = Math.min(
        1,
        Math.max(0, (windowHeight - rect.top) / windowHeight)
      );

      // Scale image from 0.3x → 0.8x
      if (progress >= 0 && progress <= 1) {
        const scale = 0.3 + progress * 0.55;
        image.style.transform = `scale(${scale})`;
      }

      // Handle title visibility and position
      const title = titleRef.current;
      if (!title) return;

      if (rect.top <= 0 && rect.bottom > windowHeight) {
        // Section in view → fix the title
        title.style.position = "fixed";
        title.style.top = "40px";
        title.style.left = "50%";
        title.style.transform = "translateX(-50%)";
        title.style.opacity = "1";
      } else {
        // Section out of view → unfix
        title.style.position = "absolute";
        title.style.top = "0";
        title.style.opacity = "0";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Zoom Section */}
      <div id="zoom-section" className="h-[200vh] relative bg-white">
        {/* Section title (fixed only during section scroll) */}
        <div
          ref={titleRef}
          className="!text-5xl md:!text-6xl font-light  tracking-normal md:tracking-widest text-teal-600 z-20 transition-opacity duration-300"
          style={{
            position: "absolute",
            top: "0",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: 0,
          }}
        >
          WHAT WE DO
        </div>

        {/* Zooming image */}
        <div
          ref={imageRef}
          className="sticky top-0 h-screen flex items-end justify-center overflow-hidden"
          style={{
            transform: "scale(0.3)",
            transformOrigin: "center bottom",
            transition: "transform 0.1s linear",
          }}
        >
          <Image
            src={zoom}
            alt="Zoom Image"
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutThird;
