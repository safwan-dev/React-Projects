import React from 'react'
import { FaGlobe, FaHeadset, FaShieldAlt, FaDollarSign } from 'react-icons/fa'

function WhyChooseUs() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          Why Choose Us
        </h2>
        <p className="text-gray-600 mt-3">
          We make every journey memorable with quality service and affordable prices.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-2xl 
        hover:-translate-y-2 transition-all duration-300">
          <FaGlobe className="text-5xl text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            Worldwide Tours
          </h3>
          <p className="text-gray-600">
            Explore amazing destinations around the world with carefully planned tour packages.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-2xl 
        hover:-translate-y-2 transition-all duration-300">
          <FaShieldAlt className="text-5xl text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            Safe Travel
          </h3>
          <p className="text-gray-600">
            Your safety is our priority during every trip.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-2xl 
        hover:-translate-y-2 transition-all duration-300">
          <FaDollarSign className="text-5xl text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            Best Prices
          </h3>
          <p className="text-gray-600">
            Enjoy premium travel experiences at affordable prices.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center 
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <FaHeadset className="text-5xl text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            24/7 Support
          </h3>
          <p className="text-gray-600">
            Our support team is always available whenever you need assistance.
          </p>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs