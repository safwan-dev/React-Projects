import React from 'react'
import { FaStar, FaRegUser } from "react-icons/fa"

function Reviews() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">
          What Our Travelers Say
        </h2>
        <p className="text-gray-600 mt-3">
          Hear from our happy customers who explored the world with us.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
      gap-8">
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg 
        hover:shadow-2xl transition-all duration-300">
          <FaRegUser className="text-5xl text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-center mt-5">
            John Smith
          </h3>
          <div className="flex justify-center text-yellow-400 mt-3">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-gray-600 text-center mt-5">
            Amazing experience! Everything was perfectly planned and I enjoyed every moment of the trip.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl 
        transition-all duration-300">
          <FaRegUser className="text-5xl text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-center mt-5">
            Sarah Johnson
          </h3>
          <div className="flex justify-center text-yellow-400 mt-3">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-gray-600 text-center mt-5">
            Best travel agency I've ever booked with. Highly recommended!
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl 
        transition-all duration-300">
          <FaRegUser className="text-5xl text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-center mt-5">
            David Wilson
          </h3>
          <div className="flex justify-center text-yellow-400 mt-3">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <p className="text-gray-600 text-center mt-5">
            Friendly guides, affordable packages and unforgettable memories.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Reviews