import React from "react";

const PrivacyPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">
        {" "}
        Google Cloud Privacy Policy
      </h1>
      <section className="mb-6">
        <p className="text-gray-700">
          This policy explains how Google collects, uses, and protects your
          personal data when you use Google Cloud services. It's designed to
          ensure transparency and compliance with privacy regulations like GDPR
          and CCPA.
        </p>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Data Collection</h2>
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          <li>
            <span className="font-bold">Information you provide:</span>
            Account details, billing information, contact information
          </li>
          <li>
            <span className="font-bold">
              Information collected automatically:
            </span>{" "}
            Usage data, logs, metrics, IP addresses, device information
          </li>
          <li>
            <span className="font-bold">Information from other sources:</span>{" "}
            Data combined from different services you use
          </li>
        </ul>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Data Use</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>Providing and improving services</li>
          <li>Personalization of services and recommendations</li>
          <li>
            Communication (service updates, security alerts, support
            information)
          </li>
          <li>Research and development</li>
          <li>Legal compliance</li>
          <li>
            Security (detecting and preventing fraud, abuse, and security
            incidents)
          </li>
        </ul>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Data Sharing</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>With your consent</li>
          <li>With service providers</li>
          <li>For legal reasons</li>
          <li>In case of business transfers</li>
          <li>Aggregated or de-identified data</li>
        </ul>
      </section>
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Your Rights</h2>
        <ul className="list-disc pl-5 text-gray-700">
          <li>Access to your data</li>
          <li>Correction of inaccurate data</li>
          <li>Deletion of your data (with some exceptions)</li>
          <li>Data portability</li>
          <li>Objection to certain types of processing</li>
          <li>Restriction on data use</li>
        </ul>
      </section>

      <p className="text-gray-700 mt-2">
        For full details on data security, retention, international transfers,
        and how to contact Google&apos;s Data Protection Officer, please refer
        to the complete Privacy Policy document.
      </p>

      <section>
        <p className="text-gray-500 text-sm mt-5">
          This Privacy Policy was last updated on 1 November 2025.
        </p>
      </section>
    </div>
  );
};
export default PrivacyPage;
