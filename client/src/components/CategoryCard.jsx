import React from 'react'
import { initialproduct } from '../data/product'
import { Tag } from 'lucide-react'

const AvailableCategory = [
    "All", ...new Set(initialproduct.map(p => p.category))
]
const CategoryCard = ({ selectedCategory, setSelectedCategory }) => {
    return (
        <>
            <div className='flex flex-wrap gap-3 border-b border-gray-800 pb-6'>
                <Tag className='w-5 h-5 text-orange-500 mt-2 mr-4 hidden sm:block' />
                {AvailableCategory.map((category) => <button onClick={() => setSelectedCategory(category)} key={category} className={`px-5 py-2 text-sm font-bold rounded-full transition duration-200 shadow-md ${selectedCategory === category ? "bg-orange-600 text-white shadow-orange-800/50" : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400 border border-gray-700"}`}>{category}</button>)}
            </div>
        </>
    )
}

export default CategoryCard