"use client";
import React from "react";

// Desktop Version
const ContactHeroDesktop: React.FC = () => {
  return (
    <section className="!m-15 min-h-screen bg-white flex items-center justify-center px-4 relative">
      <div className="max-w-7xl w-full relative">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-[80%_20%] min-h-[600px] relative">
            
            {/* Left side - Contact Form */}
            <div className="!p-8 lg:!p-22 flex flex-col justify-center relative z-10">
              <div className="max-w-md mx-auto w-full">
                <h2 className="!text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  GET IN <span className="text-teal-600">TOUCH</span>
                </h2>
                <p className="text-gray-600 !mb-8 leading-relaxed">
          For any enquiries, our team is always available to assist and provide the information you need.
                </p>

                {/* ✅ FormSubmit Integration */}
                <form
                  action="https://formsubmit.co/jasc.pondicherry@gmail.com"
                  method="POST"
                  className="!space-y-4"
                >
                  {/* Hidden Inputs */}
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="hidden"
                    name="_next"
                    value="https://jasc-pondicherry.com/thank-you"
                  />

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 !mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 !mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your.email@example.com"
                      className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 !mb-2"
                    >
                      Phone number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-gray-700 !mb-2"
                    >
                      What service you need?
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="Interior">Interior</option>
                      <option value="Exterior">Exterior</option>
                      <option value="Construction">Construction</option>
                      <option value="3D Graph">3D graph</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full !bg-teal-600 hover:bg-teal-700 !text-white font-semibold !py-4 px-6 !rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
                  >
                    Submit
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-7-7l7 7-7 7"
                      />
                    </svg>
                  </button>
                </form>
              </div>
            </div>

            {/* Right column blank space */}
            <div className="relative z-10 bg-black hidden lg:block"></div>

            {/* Map overlay */}
            <div className="absolute top-8 bottom-8 right-8 !z-20 flex items-center justify-center pointer-events-none">
              <div className="w-[400px] h-full shadow-2xl rounded-2xl overflow-hidden pointer-events-auto">
                <iframe
                  className="w-full h-full border-0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086113387274!2d144.9630583155041!3d-37.81362774264326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f0ec7f8d%3A0x5045675218ceed0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sau!4v1631876767813!5m2!1sen!2sau"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Mobile Version
const ContactHeroMobile: React.FC = () => {
  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden !p-4">
          <div className="mb-6">
            <h2 className="!text-3xl font-bold text-gray-900 !mt-20">
              GET IN <span className="text-teal-600">TOUCH</span>
            </h2>
            <p className="text-gray-600 !mb-3 text-sm leading-relaxed">
              Quisque suscipit ipsum sed, eu venenatis leo ornare eget. Ut
              porta facilisis elementum.
            </p>

            {/* ✅ FormSubmit Integration */}
            <form
              action="https://formsubmit.co/jasc.pondicherry@gmail.com"
              method="POST"
              className="!space-y-4"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://jasc-pondicherry.com/thank-you"
              />

              <div>
                <label
                  htmlFor="name-mobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name-mobile"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="email-mobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email-mobile"
                  name="email"
                  placeholder="your.email@example.com"
                  className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="phone-mobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone number *
                </label>
                <input
                  type="tel"
                  id="phone-mobile"
                  name="phone"
                  required
                  placeholder="+91 98765 43210"
                  className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="service-mobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  What service you need?
                </label>
                <select
                  id="service-mobile"
                  name="service"
                  className="w-full !px-4 !py-3 !border !border-gray-300 !rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-white"
                >
                  <option value="">Select an option</option>
                  <option value="Interior">Interior</option>
                  <option value="Exterior">Exterior</option>
                  <option value="Construction">Construction</option>
                  <option value="3D Graph">3D graph</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full !bg-teal-600 hover:bg-teal-700 !text-white font-semibold !py-4 !px-6 !rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                Submit
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-7-7l7 7-7 7"
                  />
                </svg>
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="w-full h-64 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086113387274!2d144.9630583155041!3d-37.81362774264326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f0ec7f8d%3A0x5045675218ceed0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sau!4v1631876767813!5m2!1sen!2sau"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Component
const ContactHero: React.FC = () => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile ? <ContactHeroMobile /> : <ContactHeroDesktop />;
};

export default ContactHero;
