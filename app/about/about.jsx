import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
        <p className="text-lg text-gray-600">
          Learn more about our story and what drives us forward
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-white rounded-lg border shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To deliver innovative solutions that empower businesses and individuals,
            ensuring reliability, performance, and user-friendly experiences. We aim
            to bridge technology and creativity to make a lasting impact.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white rounded-lg border shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To be a global leader in modern technology, inspiring trust and
            excellence. We envision a future where our products and services
            transform lives and create sustainable growth for communities worldwide.
          </p>
        </div>
      </div>

      {/* Extra Section (Optional: Values) */}
      <div className="mt-12 bg-gray-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Values</h2>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Innovation, Integrity, and Impact. We believe in pushing boundaries,
          staying true to our commitments, and creating meaningful change.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;