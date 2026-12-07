import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const OrderConfirmation = ({ deliveryDetails }) => {
    return (
        <>
            <div className="container mx-auto md:px-8 pt-12">
                <div className='p-12 bg-gray-900 rounded-3xl shadow-2xl max-w-2xl mx-auto  text-center mt-12 border border-green-700 text-white'>
                    <CheckCircle className='w-24 h-24 text-green-500 mx-auto mb-6 drop-shadow-lg' />
                    <h2 className='text-4xl font-extrabold text-white mb-4 capitalize'>order confirmed!</h2>
                    <p className='text-gray-600 text-lg mb-6'>
                        your Transaction is complete. A Confirmation email has been sent to your account
                    </p>
                    <div className='p-6 bg-green-900/30 border border-green-700 rounded-xl font-mono text-left inline-block text-green-300 text-sm 
                    '>
                        <p className='font-semibold text-lg mb-1 '>{deliveryDetails?.name}
                        </p>
                        <p>{deliveryDetails?.address}</p>
                        <p>{deliveryDetails?.city}, {deliveryDetails?.zip}</p>
                    </div>
                    <Link to={"/"} className="w-80 mt-5 ml-30 py-4 px-10 bg-orange-600  text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex  items-center space-x-2 transform hover:ring-4 hover:ring-pink-600/50  tracking-wider">
                        <shoppingcartplus className='w-5 h-5 ml-4' />
                        <span>Continuous Shopping</span>
                    </Link>

                </div>
            </div>
        </>
    )
}

export default OrderConfirmation