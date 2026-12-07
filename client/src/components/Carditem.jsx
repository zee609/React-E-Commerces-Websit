import React from 'react'
import { useCart } from '../context/CartContext'
import { X } from 'lucide-react'


const Carditem = ({ item }) => {
    const { AddToCart, RemoverFromCart } = useCart();

    const increaseQ = () => AddToCart(item);
    const descreaseQ = () => RemoverFromCart(item.id);
    return (
        <div className='flex items-center sm:flex-row justify-between p-4 sm:p-6 mb-4 bg-gray-800 rounded-xl shadow-2xl border-gray-700 transition duration-300 hover:border-orange-600/50 '>
            <div className='flex items-center space-x-4 w-full sm:w-auto'>
                <img src={item.image} alt={item.name} className='w-24 h-24 object-contain bg-white
                 rounded-lg border-2 border-gray-500' />
            </div>
            <div className='grow px-4'>
                <h3 className='text-xl font-bold text-white line-clamp-1'>{item.name}</h3>
                <p className='text-lg text-orange-400 font-semibold'>₨  {item.priceCents.toFixed(2)}</p>
            </div>
            <div className="flex justify-between items-center sm:justify-end w-full sm:w-2/5 mt-0 space-x-4">
                <div className='flex items-center border border-gray-700 rounded-full  overflow-hidden shadow-lg'>
                    <button onClick={descreaseQ} className="px-2 cursor-pointer text-gray-400 bg-gray-800 hover:bg-gray-800/50 transition duration-150 w-8 h-8 items-center justify-center">-</button>
                    <span className='px-3 text-base font-bold text-white bg-gray-800' >{item.quantity}</span>
                    <button onClick={increaseQ} className="px-2 cursor-pointer text-gray-400 bg-gray-800 hover:bg-gray-800/50 transition duration-150 w-8 h-8 items-center justify-center">+</button>
                </div>
                <p className='font-extrabold text-orange-300 w-24 text-right hidden md:block'>₨ {(item.priceCents * item.quantity).toFixed(2)}</p>
                <button onClick={() => RemoverFromCart(item.id, true)}
                    className='p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/40 transition duration-150 shadow-md'
                ><X className='w-5 h-5' /></button>
            </div>
        </div>
    )
}

export default Carditem