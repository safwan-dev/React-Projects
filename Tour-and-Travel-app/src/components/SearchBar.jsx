import React from 'react'

function SearchBar() {
  return (
    <div className='flex flex-col md:flex-row gap-4 bg-white
    p-6 rounded-xl shadow-lg'>
        <input className='border p-3 rounded-lg outline-none
        focus:ring-2 focus:ring-blue-500'
        type="text" placeholder='Destination'/>
        <input className='border p-3 rounded-lg outline-none
        focus:ring-2 focus:ring-blue-500'
        type="date" placeholder='date'/>
        <input className='border p-3 rounded-lg outline-none
        focus:ring-2 focus:ring-blue-500'
        type="text" placeholder='guest'/>
        <button className='bg-blue-600 text-white px-6 py-3
        rounded-lg hover:bg-blue-700 transition'>
            Search
        </button>
    </div>
  )
}

export default SearchBar