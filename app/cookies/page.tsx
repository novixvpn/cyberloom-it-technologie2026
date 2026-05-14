import React from "react";

const CookiesPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Cookie Policy</h1>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">What Are Cookies?</h2>
        <p className="text-gray-700">
          Cookies are small text files stored on your device by the websites you
          visit. They are widely used to make websites work efficiently,
          remember your preferences, and provide information to site owners.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">How We Use Cookies</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>To enable essential site functionality and security</li>
          <li>To remember your preferences and settings</li>
          <li>To analyze site usage and improve performance</li>
          <li>
            To personalize content and, where applicable, provide relevant
            offers
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Types of Cookies We Use</h2>
        <div className="space-y-3 text-gray-700">
          <div>
            <p className="font-semibold">Strictly Necessary Cookies</p>
            <p>
              Required for the website to function. These cannot be switched
              off.
            </p>
          </div>
          <div>
            <p className="font-semibold">Performance Cookies</p>
            <p>
              Help us understand how visitors interact with the site to improve
              user experience.
            </p>
          </div>
          <div>
            <p className="font-semibold">Functionality Cookies</p>
            <p>
              Remember choices you make to provide enhanced, personalized
              features.
            </p>
          </div>
          <div>
            <p className="font-semibold">Targeting/Advertising Cookies</p>
            <p>
              Used to deliver ads more relevant to you and your interests, where
              applicable.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Managing Cookies</h2>
        <p className="text-gray-700">
          You can manage or disable cookies at any time by adjusting your
          browser settings. Please note that disabling certain cookies may
          affect the functionality and features of this website.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Changes to This Policy</h2>
        <p className="text-gray-700">
          We may update this Cookie Policy from time to time to reflect changes
          in technology, legislation, or our services. We encourage you to
          review this page periodically for the latest information.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
        <p className="text-gray-700">
          If you have any questions about our use of cookies, please contact us
          at
          <span> </span>
          <a
            href="mailto:info@cyberloomittechnologies.com"
            className="text-blue-600 underline"
          >
            info@cyberloomittechnologies.com
          </a>
          .
        </p>
        <p className="text-gray-500 text-sm mt-4">
          This Cookie Policy was last updated on 1 November 2025.
        </p>
      </section>
    </div>
  );
};

export default CookiesPage;
