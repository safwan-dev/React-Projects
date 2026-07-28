import React from 'react'
import { Navbar } from '../components'
import HunzaImage from '../assets/Hunza.jpg'

function TourDetails() {
  return (
    <>
      <Navbar />
      <div>
      <section className="bg-blue-600 text-white 
      py-16 text-center">
        <h1 className="text-4xl font-bold">
          Hunza Valley Tour
        </h1>
        <p className="mt-3">
          Explore the beauty of northern Pakistan
        </p>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <img
            src={HunzaImage}
            alt="Hunza Valley"
            className="rounded-lg shadow-lg w-full h-96 object-cover"
          />
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Hunza Valley Adventure
            </h2>
            <p className="text-gray-600 mb-3">
              Location: Gilgit Baltistan
            </p>
            <p className="text-gray-600 mb-3">
              Duration: 5 Days
            </p>
            <p className="text-blue-600 text-xl font-bold mb-5">
              Price: $500
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Experience breathtaking mountains,
              beautiful lakes and unforgettable
              landscapes with our Hunza tour package.
            </p>
            <button className="bg-blue-600 text-white px-6 
            py-3 rounded-lg">
              Book Now
            </button>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">
          Tour Schedule
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              Day 1
            </h3>
            <p>
              Arrival and explore Hunza city.
            </p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              Day 2
            </h3>
            <p>
              Visit famous valleys and viewpoints.
            </p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              Day 3-5
            </h3>
            <p>
              Explore lakes, mountains and local culture.
            </p>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

export default TourDetails