"use client"
import Image from "next/image"
import Link from "next/link"
import React, { useLayoutEffect, useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { usePathname } from "next/navigation"
import logo from "../assets/icons/logob.png"
import ContactIcon from '../assets/icons/Contactus.svg';

const Navbar = () => {
  const pathname = usePathname()
  const navWrapperRef = useRef<HTMLDivElement | null>(null)
  const navRef = useRef<HTMLUListElement | null>(null)
  const highlightRef = useRef<HTMLDivElement | null>(null)
  const navbarRef = useRef<HTMLElement | null>(null)
  const mobileMenuRef = useRef<HTMLDivElement | null>(null)

  const [isVisible, setIsVisible] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [drawerWidth, setDrawerWidth] = useState(0)
  const lastScrollY = useRef(0)

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  // Calculate drawer width (75% of screen)
  useEffect(() => {
    const calculateDrawerWidth = () => {
      const screenWidth = window.innerWidth
      setDrawerWidth(Math.floor(screenWidth * 0.75))
    }

    calculateDrawerWidth()
    window.addEventListener('resize', calculateDrawerWidth)
    return () => window.removeEventListener('resize', calculateDrawerWidth)
  }, [])

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY <= 10) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true)
      }
      lastScrollY.current = currentScrollY
    }

    let ticking = false
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", throttledHandleScroll, { passive: true })
    return () => window.removeEventListener("scroll", throttledHandleScroll)
  }, [])

  // Animate navbar visibility
  useEffect(() => {
    if (navbarRef.current) {
      gsap.to(navbarRef.current, {
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
        duration: 0.8,
        ease: "power2.inOut"
      })
    }
  }, [isVisible])

  // Animate mobile menu
  useEffect(() => {
    if (mobileMenuRef.current && drawerWidth > 0) {
      if (isMobileMenuOpen) {
        gsap.set(mobileMenuRef.current, { display: "block" })
        gsap.to(mobileMenuRef.current, {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out"
        })
        document.body.style.overflow = "hidden"
      } else {
        gsap.to(mobileMenuRef.current, {
          x: drawerWidth,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(mobileMenuRef.current, { display: "none" })
          }
        })
        document.body.style.overflow = "unset"
      }
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen, drawerWidth])

  // Highlight animation - COMPLETELY REWRITTEN
  useLayoutEffect(() => {
    if (!navRef.current || !navWrapperRef.current || !highlightRef.current) return

    const links = navRef.current.querySelectorAll("li a")
    if (!links || links.length === 0) return

    // Copy refs to local variables to prevent stale ref issues
    const highlightEl = highlightRef.current
    const navWrapperEl = navWrapperRef.current
    const linksArr = Array.from(links) as HTMLElement[]

    // Find the active link based on current pathname
    const activeLink = linksArr.find(
      (link) => link.getAttribute("href") === pathname
    ) || null

    // Kill all existing animations on setup
    gsap.killTweensOf([highlightEl, ...linksArr])

    // Set initial state
    gsap.set(linksArr, { color: "#000" })

    // Position highlight on active link initially
    if (activeLink) {
      const rect = activeLink.getBoundingClientRect()
      const wrapperRect = navWrapperEl.getBoundingClientRect()

      gsap.set(highlightEl, {
        x: rect.left - wrapperRect.left,
        y: rect.top - wrapperRect.top,
        width: rect.width,
        height: rect.height,
        opacity: 1
      })
      gsap.set(activeLink, { color: "#fff" })
    } else {
      gsap.set(highlightEl, { opacity: 0 })
    }

    const moveToActive = () => {
      if (!activeLink) {
        gsap.to(highlightEl, { opacity: 0, duration: 0.2, ease: "power2.in" })
        return
      }

      const rect = activeLink.getBoundingClientRect()
      const wrapperRect = navWrapperEl.getBoundingClientRect()

      gsap.to(highlightEl, {
        x: rect.left - wrapperRect.left,
        y: rect.top - wrapperRect.top,
        width: rect.width,
        height: rect.height,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out"
      })

      gsap.to(activeLink, { color: "#fff", duration: 0.2, ease: "none" })
    }

    const handleMouseEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement
      const rect = target.getBoundingClientRect()
      const wrapperRect = navWrapperEl.getBoundingClientRect()

      gsap.killTweensOf([highlightEl, ...linksArr])
      gsap.set(linksArr, { color: "#000" })

      gsap.to(highlightEl, {
        x: rect.left - wrapperRect.left,
        y: rect.top - wrapperRect.top,
        width: rect.width,
        height: rect.height,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out"
      })

      gsap.to(target, { color: "#fff", duration: 0.2, ease: "none" })
    }

    const handleMouseLeave = () => {
      gsap.killTweensOf([highlightEl, ...linksArr])
      gsap.set(linksArr, { color: "#000" })
      moveToActive()
    }

    // Add event listeners
    linksArr.forEach((link) => {
      link.addEventListener("mouseenter", handleMouseEnter)
      link.addEventListener("mouseleave", handleMouseLeave)
    })

    // Cleanup
    return () => {
      linksArr.forEach((link) => {
        link.removeEventListener("mouseenter", handleMouseEnter)
        link.removeEventListener("mouseleave", handleMouseLeave)
      })
      gsap.killTweensOf([highlightEl, ...linksArr])
    }
  }, [pathname])

  return (
    <>
      <nav
        ref={navbarRef}
        className="fixed top-[10px] left-[15px] right-[15px] max-w-[1920px] bg-gray-100 z-50 rounded-xl min-h-[62px]  shadow-md border !border-gray-400 transition-all duration-700 ease-in-out"
      >
        <div className="flex items-center justify-between h-full min-h-[65px] !px-4 sm:!px-8 lg:!px-10 xl:!px-14">
          {/* Left: Logo */}
          <div className="flex-shrink-0 h-full flex items-center">
            <Link href="/" className="flex items-center h-full !pr-15">
              <Image
                src={logo}
                alt="Logo"
                width={120}
                height={50}
                className=""
              />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <div
            ref={navWrapperRef}
            className="hidden lg:flex relative bg-gray-100 rounded-full !px-1 !py-1 shadow-inner"
          >
            {/* Highlight */}
            <div
              ref={highlightRef}
              className="absolute top-0 left-0 bg-black rounded-full pointer-events-none z-0"
            ></div>

            {/* Links */}
            <ul
              ref={navRef}
              className="flex items-center gap-6 text-base font-medium text-black relative z-10"
            >
              <li>
                <Link href="/" className="block !px-4 !py-2 rounded-full">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="block !px-4 !py-2 rounded-full">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="block !px-4 !py-2 rounded-full">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/service" className="block !px-4 !py-2 rounded-full">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Right: Desktop Contact Button + Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden lg:flex items-center gap-2 !px-6 xl:!px-10 !py-2.5 rounded-xl cursor-pointer bg-gradient-to-r from-teal-600 to-teal-700 !text-white transition-all duration-300 hover:scale-105 hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg text-sm xl:text-base font-semibold"
            >
              <Image src={ContactIcon} alt="Contact Icon" width={20} height={20} />
              Contact Us
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

        </div>
      </nav>

      <div
        ref={mobileMenuRef}
        className="lg:hidden fixed top-0 right-0 h-full bg-white/95 backdrop-blur-xl shadow-2xl z-[60] hidden overflow-y-auto border-l border-gray-200/50"
        style={{
          width: `${drawerWidth}px`,
          transform: `translateX(${drawerWidth}px)`
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between !px-2 !py-2 border-b border-gray-100">
          <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
            <Image
              src={logo}
              alt="Logo"
              width={110}
              height={75}
              className="cursor-pointer object-contain"
            />
          </Link>
          <button
            onClick={closeMobileMenu}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-teal-600 text-gray-900 hover:text-white transition-all duration-200 flex items-center justify-center"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <div className="flex flex-col justify-between" style={{ minHeight: 'calc(100vh - 97px)' }}>
          <nav className="!p-3 !space-y-1">
            {/* Home */}
            <Link
              href="/"
              className={`block !px-4 !py-3 rounded-lg transition-all duration-200 ${pathname === "/"
                ? "!text-teal-600 font-medium"
                : "text-gray-700 hover:text-teal-600 hover:bg-gray-50 active:bg-gray-100"
                }`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>

            <div className="!border !border-gray-200"></div>

            {/* About */}
            <Link
              href="/about"
              className={`block !px-4 !py-3 rounded-lg transition-all duration-200 ${pathname === "/about"
                ? "!text-teal-600 font-medium"
                : "text-gray-700 hover:text-teal-600 hover:bg-gray-50 active:bg-gray-100"
                }`}
              onClick={closeMobileMenu}
            >
              About Us
            </Link>

            <div className="!border !border-gray-200"></div>

            {/* Projects */}
            <Link
              href="/projects"
              className={`block !px-4 !py-3 rounded-lg transition-all duration-200 ${pathname === "/projects"
                ? "!text-teal-600 font-medium"
                : "text-gray-700 hover:text-teal-600 hover:bg-gray-50 active:bg-gray-100"
                }`}
              onClick={closeMobileMenu}
            >
              Projects
            </Link>

            <div className="!border !border-gray-200"></div>

            {/* Services */}
            <Link
              href="/service"
              className={`block !px-4 !py-3 rounded-lg transition-all duration-200 ${pathname === "/services"
                ? "!text-teal-600 font-medium"
                : "text-gray-700 hover:text-teal-600 hover:bg-gray-50 active:bg-gray-100"
                }`}
              onClick={closeMobileMenu}
            >
              Services
            </Link>
          </nav>

          {/* Footer CTA */}
          {/* Footer CTA */}
          <div className=" border-t border-gray-100">
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className={`flex items-center justify-center gap-3  rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 !text-white !py-3 !mx-2  font-semibold transition-all duration-300 hover:scale-105 hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg ${pathname === "/contact" ? "ring-2 ring-offset-2 ring-teal-600" : ""
                }`}
            >
              <Image src={ContactIcon} alt="Contact Icon" width={20} height={20} />
              Contact Us
            </Link>
          </div>

        </div>


      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[55] transition-opacity duration-300"
          onClick={closeMobileMenu}
        ></div>
      )}
    </>
  )
}

export default Navbar