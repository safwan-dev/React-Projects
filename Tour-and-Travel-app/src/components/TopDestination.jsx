import React from 'react'
import ParisImage from '../assets/Paris.jpg'
import DubaiImage from '../assets/Dubai.jpg'
import BaliImage from '../assets/Bali.jpg'
import TurkeyImage from '../assets/Turkey.jpg'
import SwitzerlandImage from '../assets/Switzerland.jpg'
import MaldiveImage from '../assets/Maldives.jpg'

function TopDestination() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          Explore Top Destinations
        </h2>
        <p className="text-gray-600 mt-3">
          Discover breathtaking places around the world.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={ParisImage}
            alt="Paris"
            className="w-full h-72 object-cover hover:scale-110 
            transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={DubaiImage}
            alt="Dubai"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={BaliImage}
            alt="Bali"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={TurkeyImage}
            alt="Turkey"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={SwitzerlandImage}
            alt="Switzerland"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={MaldiveImage}
            alt="Maldives"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
      </div>
    </section>
  )
}

export default TopDestination