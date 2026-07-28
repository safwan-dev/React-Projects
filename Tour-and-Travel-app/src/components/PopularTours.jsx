import React from 'react'
import ParisImage from '../assets/Paris.jpg'
import DubaiImage from '../assets/Dubai.jpg'
import BaliImage from '../assets/Bali.jpg'

function PopularTours() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          Popular Tour Destinations
        </h2>
        <p className="text-gray-600 mt-3">
          Discover our most loved travel packages around the world.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl overflow-hidden shadow-lg 
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <img
            src={ParisImage}
            alt="Paris"
            className="w-full h-64 object-cover"
          />
          <div className="p-5">
            <h3 className="text-2xl font-semibold">
              Paris
            </h3>
            <p className="text-gray-600 mt-2">
              Experience the beauty of the Eiffel Tower and romantic streets.
            </p>
            <p className="text-blue-600 text-xl font-bold mt-4">
              $2000
            </p>
            <button className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg
            hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl 
        hover:-translate-y-2 transition-all duration-300">
          <img
            src={DubaiImage}
            alt="Dubai"
            className="w-full h-64 object-cover"
          />
          <div className="p-5">
            <h3 className="text-2xl font-semibold">
              Dubai
            </h3>
            <p className="text-gray-600 mt-2">
              Explore luxury shopping, deserts and the Burj Khalifa.
            </p>
            <p className="text-blue-600 text-xl font-bold mt-4">
              $1500
            </p>
            <button className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl overflow-hidden shadow-lg 
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <img
            src={BaliImage}
            alt="Bali"
            className="w-full h-64 object-cover"
          />
          <div className="p-5">
            <h3 className="text-2xl font-semibold">
              Bali
            </h3>
            <p className="text-gray-600 mt-2">
              Relax on beautiful beaches and enjoy breathtaking nature.
            </p>
            <p className="text-blue-600 text-xl font-bold mt-4">
              $1800
            </p>
            <button className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PopularTours