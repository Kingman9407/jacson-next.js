"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import craftImg from "../projects/assets/interior/interior4/pd2.jpg";
import cssAnimationImg from "../projects/assets/interior/interior3/pc3.jpg";
import svgFiltersImg from "../projects/assets/exterior/exterior5/pe1.jpg";
import scrollAnimationImg from "../projects/assets/interior/interior1/pa1.jpg";

const courses = [
  {
    id: "craft",
    title: "Neon Gym",
    description:
      "A modern fitness studio designed to elevate strength, endurance, and overall wellbeing with an inspiring training environment.",
    imageUrl: craftImg.src,
    link: "../projects/4",
  },

  {
    id: "css-animation",
    title: "Luxury Restaurant",
    description:
      "Experience premium comfort with refined spaces designed to provide relaxation, elegance, and unforgettable hospitality.",
    imageUrl: cssAnimationImg.src,
    link: "../projects/3",
  },
  {
    id: "svg-filters",
    title: "Modern Villa",
    description:
      "A serene and beautifully crafted villa space that blends architectural style with open, airy living for ultimate comfort.",
    imageUrl: svgFiltersImg.src,
    link: "../projects/5",
  },
  {
    id: "scroll-animation",
    title: "Office",
    description:
      "A functional and creative workspace concept designed to enhance productivity, collaboration, and modern business needs.",
    imageUrl: scrollAnimationImg.src,
    link: "../projects/1",
  },
];

const AnimatedCard = ({ course, index, router }: any) => {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => course.link && router.push(course.link)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      style={{
        height: "clamp(220px, 28vw, 360px)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0px) scale(1)"
          : "translateY(52px) scale(0.96)",
        transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 150}ms,
                     transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 150}ms`,
        boxShadow: hovered
          ? "0 24px 48px rgba(0,0,0,0.22)"
          : "0 4px 20px rgba(0,0,0,0.10)",
      }}
    >
      <img
        src={course.imageUrl}
        alt={course.title}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: hovered
            ? "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.08) 100%)"
            : "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0) 100%)",
          transition: "background 0.4s ease",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 !p-7 flex flex-col gap-2">
        <h3
          className="text-white font-semibold uppercase tracking-widest leading-tight"
          style={{
            fontSize: "clamp(13px, 1.1vw, 17px)",
            textShadow: "0 1px 6px rgba(0,0,0,0.5)",
            transform: hovered ? "translateY(-4px)" : "translateY(0)",
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {course.title}
        </h3>

        <p
          className="text-white/85 leading-relaxed overflow-hidden"
          style={{
            fontSize: "clamp(12px, 0.9vw, 14px)",
            maxHeight: hovered ? "100px" : "0px",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(10px)",
            transition:
              "max-height 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease 0.05s, transform 0.4s ease",
            textShadow: "0 1px 4px rgba(0,0,0,0.4)",
          }}
        >
          {course.description}
        </p>

        <div
          className="flex items-center gap-2 text-teal-600 font-medium uppercase tracking-wider"
          style={{
            fontSize: "clamp(10px, 0.75vw, 12px)",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateX(0)" : "translateX(-10px)",
            transition: "opacity 0.3s ease 0.1s, transform 0.35s ease 0.1s",
          }}
        >
          View Project
          <svg
            viewBox="0 0 16 16"
            className="w-3 h-3 fill-none stroke-current stroke-2"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[3px] bg-teal-600 rounded-full"
        style={{
          width: hovered ? "100%" : "0%",
          transition: "width 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
};

const AnimatedHoverDisclosures = () => {
  const router = useRouter();
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#FAFAF5] from-70% to-[#DBFFFA] flex flex-col items-center md:!py-20 py-10 px-4 md:px-16 font-sans">
      <div
        ref={headerRef}
        className="text-center md:mb-4 mb-8 max-w-5xl w-full"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <h1
          className="font-bold mb-4 text-gray-900"
          style={{ fontSize: "clamp(28px, 4.5vw, 64px)" }}
        >
          Explore Our Works
        </h1>

        <p
          className="text-gray-500 leading-relaxed text-balance md:!pb-10 pb-4"
          style={{ fontSize: "clamp(14px, 1vw, 17px)" }}
        >
          Step into our gallery and discover the dedication, creativity, and
          attention to detail that define every structure we build.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-screen-xl">
        {courses.map((course, index) => (
          <AnimatedCard
            key={course.id}
            course={course}
            index={index}
            router={router}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedHoverDisclosures;