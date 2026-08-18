// app/privacy/page.tsx
import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="!min-h-screen !bg-gray-100">
      {/* Header */}
      <header className="!bg-teal-600 !text-white !py-8 md:!py-12">
        <div className="!container !mx-auto !px-4 md:!px-6 lg:!px-8">
          <h1 className="!text-3xl md:!text-5xl !font-bold !mb-2 !pt-20">
            Privacy Policy
          </h1>
          <p className="!text-teal-100 !text-sm md:!text-base">
            Last updated: November 13, 2025
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="!container !mx-auto !px-4 md:!px-6 lg:!px-8 !py-8 md:!py-12">
        <div className="!bg-white !rounded-lg !shadow-lg !p-6 md:!p-10 lg:!p-12 !max-w-3xl !mx-auto">
          
          {/* Intro */}
          <section className="!mb-8 md:!mb-10">
            <p className="!text-gray-700 !text-base md:!text-lg !leading-relaxed">
              At <strong>JACKSON ARCH STUDIO AND CONSTRUCTION</strong>, we value your privacy and are
              committed to maintaining the confidentiality of any information you provide.
              This Privacy Policy explains how we handle information on our website and how
              we use project-related content for display purposes.
            </p>
          </section>

          {/* Information Collection */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Information We Collect
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              We do <strong>not automatically collect</strong> personal data from visitors.
              The only information we receive is what you voluntarily provide through our
              <strong> Contact Us </strong> page — such as your name, email, or phone number —
              so that we can respond to your inquiries or service requests.
            </p>
          </section>

          {/* Use of Information */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              How We Use Your Information
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              Any information you submit via our contact form or email is used solely to:
            </p>
            <ul className="!space-y-2 !mt-3 !text-gray-700">
              <li className="!flex !items-start">
                <span className="!text-teal-600 !mr-3 !mt-1">•</span>
                <span>Respond to your inquiries and provide requested information</span>
              </li>
              <li className="!flex !items-start">
                <span className="!text-teal-600 !mr-3 !mt-1">•</span>
                <span>Provide project estimates or quotations</span>
              </li>
              <li className="!flex !items-start">
                <span className="!text-teal-600 !mr-3 !mt-1">•</span>
                <span>Communicate about ongoing or potential construction projects</span>
              </li>
            </ul>
          </section>

          {/* Project Showcases */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Project Showcases and Client Work
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              Our website includes a portfolio section showcasing completed construction
              projects. These displays are used to highlight our craftsmanship and range
              of services. We only feature project photos and descriptions that:
            </p>
            <ul className="!space-y-2 !mt-3 !text-gray-700">
              <li className="!flex !items-start">
                <span className="!text-teal-600 !mr-3 !mt-1">•</span>
                <span>Have been approved for public use by the client, or</span>
              </li>
              <li className="!flex !items-start">
                <span className="!text-teal-600 !mr-3 !mt-1">•</span>
                <span>Do not include any personal, private, or identifiable client data</span>
              </li>
            </ul>
            <p className="!text-gray-700 !mt-4 !leading-relaxed">
              If a client wishes to have their project removed or updated from our showcase,
              they may contact us at any time to request changes.
            </p>
          </section>

          {/* Third-Party Services */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Third-Party Links and Embedded Content
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              Our website may include third-party integrations such as Google Maps or links to
              suppliers and partners. These external websites may have their own privacy
              policies. We encourage visitors to review them before interacting with such content.
            </p>
          </section>

          {/* Data Security */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Data Security
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              We take appropriate steps to protect any information you share with us from
              unauthorized access or misuse. However, no online communication method is
              completely secure.
            </p>
          </section>

          {/* Updates */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Changes to This Policy
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              We may update this Privacy Policy occasionally. Any changes will be posted on
              this page with an updated “Last updated” date.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
     
    </div>
  );
}
