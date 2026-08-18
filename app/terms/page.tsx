// app/terms/page.tsx
import React from 'react';

export default function TermsAndConditions() {
  return (
    <div className="!min-h-screen !bg-gray-100">
      {/* Header */}
      <header className="!bg-teal-600 !text-white !py-8 md:!py-12">
        <div className="!container !mx-auto !px-4 md:!px-6 lg:!px-8">
          <h1 className="!text-3xl md:!text-5xl !font-bold !mb-2 !pt-20">
            Terms and Conditions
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
              Welcome to the website of <strong>Your Construction Company</strong>. 
              By accessing or using our website, you agree to comply with and be bound 
              by the following terms and conditions. Please read them carefully before using our services.
            </p>
          </section>

          {/* Use of Website */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Use of Our Website
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              The content on this website, including images of completed projects, text, graphics, 
              and other materials, is provided for informational and showcase purposes only. 
              You may view, download, or print content for personal and non-commercial use, 
              but you must not modify, reproduce, or distribute any material without our prior written consent.
            </p>
          </section>

          {/* Project Showcases */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Project Showcases
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              The projects displayed on our website represent work completed for our clients. 
              They are shown with permission and intended to demonstrate the quality and 
              scope of our construction services. Actual project results, designs, and materials 
              may vary depending on client requirements, site conditions, and other factors.
            </p>
          </section>

          {/* Quotes and Estimates */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Quotes and Service Information
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              Any pricing, service descriptions, or estimates provided through this website 
              (including via the Contact Us page) are for general guidance only and do not 
              constitute a legally binding offer. Final quotes will be provided after a 
              proper assessment and agreement between both parties.
            </p>
          </section>

          {/* Intellectual Property */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Intellectual Property
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              All content on this website, including but not limited to text, images, logos, 
              and designs, is the intellectual property of <strong>Your Construction Company</strong> 
              unless otherwise stated. Unauthorized use, copying, or distribution of our content 
              is strictly prohibited.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Limitation of Liability
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              While we strive to ensure all information on this website is accurate and up to date, 
              we make no warranties or representations about its completeness, reliability, or accuracy. 
              We are not responsible for any loss or damage arising from the use or inability to use 
              the website or its contents.
            </p>
          </section>

          {/* Third-Party Links */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Third-Party Links
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              Our website may contain links to external websites or resources that are not operated 
              by us. We have no control over their content and are not responsible for any damages 
              or issues that may arise from using such third-party websites.
            </p>
          </section>

          {/* Modifications */}
          <section className="!mb-8 md:!mb-10">
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Changes to These Terms
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              We may update these Terms and Conditions from time to time. Any changes will be 
              posted on this page with the updated date above. Continued use of our website 
              after changes are posted constitutes acceptance of those terms.
            </p>
          </section>

          {/* Contact Info */}
          <section>
            <h2 className="!text-2xl md:!text-3xl !font-bold !text-teal-600 !mb-4 md:!mb-6">
              Contact Us
            </h2>
            <p className="!text-gray-700 !leading-relaxed">
              If you have any questions about these Terms and Conditions, please contact us 
              through our <strong>Contact Us</strong> page.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
   
    </div>
  );
}
