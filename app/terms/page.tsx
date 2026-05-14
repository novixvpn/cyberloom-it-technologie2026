import React from "react";

const TermsPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Terms and Conditions
      </h1>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">
          Google Cloud Terms of Service
        </h2>
        <p className="text-gray-700">
          The Terms of Service (ToS) is the main contract between you (the
          customer) and Google Cloud. It defines the terms and conditions under
          which you can use the services.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Key Components</h2>
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          <li>
            <span className="font-bold">Definitions:</span> Key terms used
            throughout the agreement
          </li>
          <li>
            <span className="font-bold">Account Creation and Use:</span>{" "}
            Eligibility requirements, account security responsibilities
          </li>
          <li>
            <span className="font-bold">Service Level Agreements (SLAs):</span>{" "}
            Guarantees about service uptime and performance
          </li>
          <li>
            <span className="font-bold">Payment Terms:</span> Billing, payment
            methods, consequences of non-payment
          </li>
          <li>
            <span className="font-bold">Intellectual Property::</span> Ownership
            of data, applications, and platform
          </li>
          <li>
            <span className="font-bold">Confidentiality:</span> Obligations to
            protect confidential information
          </li>
          <li>
            <span className="font-bold">Warranties and Disclaimers:</span>{" "}
            Limited warranties and liability limitations
          </li>
          <li>
            <span className="font-bold">Indemnification:</span> Responsibilities
            in case of claims
          </li>
          <li>
            <span className="font-bold">Limitation of Liability:</span> Caps on
            Google&apos;s financial liability
          </li>
          <li>
            <span className="font-bold">Termination:</span> Conditions for
            ending the agreement
          </li>
          <li>
            <span className="font-bold">
              Governing Law and Dispute Resolution:
            </span>{" "}
            Applicable laws and dispute handling
          </li>
          <li>
            <span className="font-bold">Changes to the Terms:</span> How
            modifications to the ToS are handled
          </li>
        </ul>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">
          Important Considerations
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          <li>SLAs are often service-specific</li>
          <li>
            Extensive disclaimers limiting Google&apos;s liability are standard
          </li>
          <li>The limitation of liability cap is typically relatively low</li>
          <li>
            The ToS may contain specific schedules for different Google services
          </li>
        </ul>
        <p className="text-gray-700 mt-2">
          It&apos;s crucial to thoroughly read and understand the full Terms of
          Service before using Google Cloud services. If you have any questions
          or concerns, consider consulting with legal counsel.
        </p>
      </section>

      <section>
        <p className="text-gray-500 text-sm">
          These Terms and Conditions were last updated on 1 November 2025.
        </p>
      </section>
    </div>
  );
};

export default TermsPage;
