import React from 'react'
import { Search } from 'lucide-react'

const SearchFliter = ({ searchTerm, setSearchTerm }) => {
    return (
        <>
            <div className='mb-5  mx-auto p-4 bg-gray-900 rounded-2xl shadow-xl border-y-gray-800 '>
                <div className="flex items-center  rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800"></div>
                <Search className='absolute  w-5 h-5 text-gray-500 ml-4 mt-3' />
                <input
                    type="text"
                    placeholder="Search..."
                    aria-label="Search"
                    name="search"
                    id="search"
                    className="w-full px-12 py-2.5 rounded-lg border border-gray-700 outline-none text-white bg-gray-800 placeholder-gray-500 text-base font-medium transition duration-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/40"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />           </div>
        </>
    )
}

export default SearchFliter