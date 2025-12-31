import React from "react";

const ContactPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Send a Message</h2>
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h2>
          <p className="text-gray-700 mb-4">
            Have questions or want to collaborate? Reach out to us using the details below.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>
              📍 <span className="font-medium">Address:</span> 123 Tech Street, Kathmandu, Nepal
            </li>
            <li>
              📧 <span className="font-medium">Email:</span> contact@myapp.com
            </li>
            <li>
              📞 <span className="font-medium">Phone:</span> +977-9800000000
            </li>
          </ul>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-600 hover:text-blue-800">🌐 Website</a>
              <a href="#" className="text-blue-600 hover:text-blue-800">🐦 Twitter</a>
              <a href="#" className="text-blue-600 hover:text-blue-800">📘 Facebook</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;