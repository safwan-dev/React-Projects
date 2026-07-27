import React from 'react'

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
            src="src\assets\Paris.jpg"
            alt="Paris"
            className="w-full h-72 object-cover hover:scale-110 
            transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="src\assets\Dubai.jpg"
            alt="Dubai"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="src\assets\Bali.jpg"
            alt="Bali"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="src\assets\Turkey.jpg"
            alt="Turkey"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="src\assets\Switzerland.jpg"
            alt="Switzerland"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="src\assets\Maldives.jpg"
            alt="Maldives"
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>
      </div>
    </section>
  )
}

export default TopDestination