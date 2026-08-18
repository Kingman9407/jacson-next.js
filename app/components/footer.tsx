import Image from "next/image";
import logo from "../assets/icons/logo.png";

const Footer = () => {
  const navigationLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT US", href: "/about" },
    { name: "PROJECT", href: "/projects" },
    { name: "SERVICES", href: "/service" },
  ];

  const footerLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms & Conditions", href: "/terms" },
  ];

  return (
    <footer className="bg-gradient-to-r from-teal-600 to-teal-700">
      {/* Main Navigation Section */}
      <div className="border-b border-teal-500/30">
        <div className="!max-w-7xl !mx-auto !py-8">
          <div className="flex flex-col md:flex-row items-center justify-between !gap-6">
            {/* Logo */}
            <div className="!text-white !text-4xl font-bold tracking-wider">
              <Image src={logo} alt="Logo" width={120} height={50} />
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-wrap items-center justify-center !gap-8 md:gap-12">
              {navigationLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="!text-white !text-sm !font-medium !tracking-wider hover:text-teal-200 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Social Media Icons */}
            <div className="flex items-center gap-5">
              {/* YouTube */}
              <a
                href="https://www.youtube.com/@jacksonarchstudio_construction"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="!text-white hover:text-teal-200 transition-colors duration-200"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a2.974 2.974 0 0 0-2.093-2.106C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.405.58A2.974 2.974 0 0 0 .502 6.186C0 8.09 0 12 0 12s0 3.91.502 5.814a2.974 2.974 0 0 0 2.093 2.106C4.495 20.5 12 20.5 12 20.5s7.505 0 9.405-.58a2.974 2.974 0 0 0 2.093-2.106C24 15.91 24 12 24 12s0-3.91-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z" />
                </svg>
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net/jacksonstudio1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="!text-white hover:text-teal-200 transition-colors duration-200"
              >
                <svg
                  className="w-10 h-7"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8.187 11.332c.625-.281.984-.79.984-1.497 0-1.47-1.105-1.948-2.47-1.948H0v8.226h6.937c1.578 0 2.922-.787 2.922-2.582 0-1.138-.495-1.91-1.672-2.199zm-4.7-2.528h2.123c.68 0 1.337.14 1.337.898 0 .75-.53.957-1.184.957H3.487v-1.855zm2.268 5.131H3.487v-1.98h2.19c.806 0 1.403.217 1.403.997 0 .797-.636.983-1.325.983zM24 8.5h-5.66V7.02H24V8.5zm-5.602 1.48c-2.073 0-3.632 1.497-3.632 3.608 0 2.168 1.54 3.598 3.74 3.598 1.787 0 2.853-.823 3.376-2.55h-1.91c-.194.64-.908.973-1.437.973-.84 0-1.45-.486-1.529-1.384h5.05c.067-.24.093-.486.093-.77-.004-2.074-1.398-3.475-3.751-3.475zm-1.579 2.829c.089-.86.625-1.326 1.475-1.326.84 0 1.324.474 1.403 1.326h-2.878z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/jacksonarchstudio_construction?igsh=cWo5NnpzeWZvemc%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="!text-white hover:text-teal-200 transition-colors duration-200"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="!max-w-7xl !mx-auto !py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="!text-white/90 text-sm">
            © Copyright 2025. All Rights Reserved
          </p>
          <div className="flex items-center gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="!text-white/90 text-sm hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
