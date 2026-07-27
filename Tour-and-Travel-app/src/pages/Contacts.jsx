import React from 'react'
import { Navbar } from '../components'

function Contacts() {
  return (
    <>
      <Navbar />
      <div>
        <section className="bg-blue-600 text-white py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Contact Us
          </h1>
          <p>
            Get in touch with us for your next adventure.
          </p>
        </section>
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Get In Touch
              </h2>
              <p className="text-gray-600 mb-4">
                Have questions about our tours? 
                Contact us anytime.
              </p>
              <p className="mb-3">
                📍 Location: Islamabad, Pakistan
              </p>
              <p className="mb-3">
                📞 Phone: +92 300 1234567
              </p>
              <p>
                ✉ Email: info@travelgo.com
              </p>
            </div>
            <form className="space-y-4">
              <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
              />
              <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg"
              />
              <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border p-3 rounded-lg"
              />
              <button
                className="bg-blue-600 text-white px-6 py-3 rounded-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}

export default Contacts