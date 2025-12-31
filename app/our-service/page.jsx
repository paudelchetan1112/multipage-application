import React from "react";
import { GlobeAltIcon, ShoppingCartIcon, CogIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/outline";

const services = [
  {
    title: "Responsive Web Design",
    description:
      "Crafting modern, mobile‑friendly websites that adapt seamlessly to any device for the best user experience.",
    icon: GlobeAltIcon,
  },
  {
    title: "E‑Commerce Solutions",
    description:
      "Building secure, scalable online stores with smooth checkout, product management, and payment integration.",
    icon: ShoppingCartIcon,
  },
  {
    title: "Custom Development",
    description:
      "Tailored applications and APIs built to meet your unique business needs with reliability and performance.",
    icon: CogIcon,
  },
  {
    title: "Mobile App Development",
    description:
      "Creating intuitive, cross‑platform mobile apps that bring your ideas to life on iOS and Android.",
    icon: DevicePhoneMobileIcon,
  },
];

const OurServicesPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
        <p className="text-lg text-gray-600">
          We provide a wide range of digital solutions to help your business grow and succeed.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-8 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <service.icon className="h-12 w-12 mx-auto text-blue-600 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h2>
            <p className="text-gray-700 text-sm leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServicesPage;