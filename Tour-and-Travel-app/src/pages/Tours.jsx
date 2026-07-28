import React from 'react'
import { Navbar } from '../components'
import HunzaImage from '../assets/Hunza.jpg'
import SkarduImage from '../assets/Skardu.jpg'
import SwatImage from '../assets/Swat.jpg'

function Tours() {
  return (
    <>
      <Navbar />
      <div>
      <section className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Explore Amazing Tours
        </h1>
        <p className="text-lg">
          Discover beautiful destinations and create unforgettable memories.
        </p>
      </section>
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Tour Packages
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={HunzaImage}
              alt="Hunza Valley"
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold">
                Hunza Valley
              </h3>
              <p className="text-gray-600 mt-2">
                Gilgit Baltistan
              </p>
              <p className="mt-2">
                Duration: 5 Days
              </p>
              <p className="text-blue-600 font-bold mt-3">
                $500
              </p>
              <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg">
                View Details
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={SkarduImage}
              alt="Skardu"
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold">
                Skardu Adventure
              </h3>
              <p className="text-gray-600 mt-2">
                Skardu
              </p>
              <p className="mt-2">
                Duration: 7 Days
              </p>
              <p className="text-blue-600 font-bold mt-3">
                $700
              </p>
              <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg">
                View Details
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={SwatImage}
              alt="Swat Valley"
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold">
                Swat Valley
              </h3>
              <p className="text-gray-600 mt-2">
                KPK
              </p>
              <p className="mt-2">
                Duration: 4 Days
              </p>
              <p className="text-blue-600 font-bold mt-3">
                $300
              </p>
              <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg">
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready For Your Next Adventure?
        </h2>
        <p className="text-gray-600 mb-6">
          Book your dream trip with us today.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Contact Us
        </button>
      </section>
    </div>
    </>
  )
}

export default Tours