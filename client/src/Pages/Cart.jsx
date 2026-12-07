import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { ChevronLeft, Zap } from 'lucide-react'
import Carditem from '../components/Carditem'

const Cart = () => {
    const { cart, cartTotal } = useCart();
    return (
        <>
            <div className='container mx-auto px-4 md:px-8 pt-8'>
                <div className="flex items-center mb-10">
                    <Link to={"/"} className='flex items-center text-gray-400 hover:text-orange-400 transition duration-150 font-semibold text-lg'>
                        <ChevronLeft className='w-6 h-6 mr-1' />
                        <span>Back to store</span>
                    </Link>
                </div>
                <h2 className='text-3xl font-bold text-white mb-10 tracking-tighter'>Shopping Cart  ({useCart().cartCount})</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className='lg:col-span-2 space-y-4'>
                        {cart.map(item => <Carditem key={item.id} item={item} />)}
                    </div>

                    <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl border-1-4 sticky top-20 h-fit border border-gray-800'>
                        <h3 className='text-3xl font-bold text-white mb-5 border-b border-y-gray-700 pb-3 flex items-center space-x-2'>
                            <div className='flex justify-between'>
                                <span className='w-6 h-6 text-orange-400'>₨</span>
                                <span className='px-4'>Order Total</span>
                            </div>
                        </h3>
                        <div className='space-y-4 text-gray-400'>
                            <div className='flex justify-between text-xl'>
                                <span className='font-medium text-gray-700 '>SubTotal :</span>
                                <span className='text-orange-400 font-semibold'>₨ {cartTotal.toFixed(2)}</span>
                            </div>
                            <div className='flex justify-between text-xl'>
                                <span className='font-medium text-gray-700 '>Shipping (Express) :</span>
                                <span className='text-green-400 font-semibold'>Free</span>
                            </div>
                            <div className='flex justify-between pt-6 border-t border-gray-700'>
                                <span className='font-medium text-xl text-white '>Estimates Total :</span>
                                <span className='font-bold text-xl text-white'>₨{cartTotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link to={"/CheckOut"} className=" w-full mt-8 py-4 px-3 bg-orange-600 text-xl text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex  items-center space-x-2 transform hover:ring-4 hover:ring-pink-600/50  tracking-wider">
                            <Zap className='w-5 h-5 ml-4' />
                            <span>Processed Securely</span>
                        </Link>
                        <span className='text-xs text-gray-600 text-center ml-12 mt-5'>All Transaction are encrypted and secure</span>

                    </div>
                </div>


            </div >
        </>
    )
}

export default Cart