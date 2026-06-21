import React from 'react'

export default function Header() {
  return (
    <div>
        <ul className='flex  gap-4'>
            <li>
                <img src="https://blinkit.com/" alt="blinkit" />
            </li>
            <li>
            mylocation
            </li>
            <li>
                <input
                value ="search"
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            </li>
            <li>
                <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
                    login
                    </button>
            </li>
            <li>
                <button className="bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600">
                    My Cart
                </button>
            </li>


        </ul>




    </div>
  )
}
