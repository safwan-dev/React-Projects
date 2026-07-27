import React from 'react'
import { Navbar } from '../components'

function About() {
  return (
    <>
      <Navbar />
      <div>
        <section className="bg-blue-600 text-white py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">
            About Our Travel Agency
          </h1>
          <p className="text-lg">
            Creating unforgettable journeys around the world
          </p>
        </section>
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto items-center text-center">
              <h2 className="text-3xl font-bold mb-4">
                Who We Are
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We are a passionate travel company dedicated
                to providing amazing travel experiences.
                Our goal is to help travelers explore
                beautiful destinations with comfort and safety.
              </p>
          </div>
        </section>
        <section className="bg-gray-100 py-16 text-center">
          <h2 className="text-3xl font-bold mb-5">
            Our Mission
          </h2>
          <p className="max-w-3xl mx-auto text-gray-600">
            Our mission is to make traveling simple,
            affordable and memorable for everyone.
          </p>
        </section>
        <section className="py-16 grid md:grid-cols-3 gap-6 px-6">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">
              10+
            </h3>
            <p>
              Years Experience
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">
              500+
            </h3>
            <p>
              Tours Completed
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-blue-600">
                10K+
            </h3>
            <p>
              Happy Travelers
            </p>
          </div>
        </section>
      </div>
    </>
  )
}

export default About