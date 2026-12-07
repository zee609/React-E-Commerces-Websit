import React from 'react'
import { House, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Navbar = () => {
    const { cartCount } = useCart()
    return (
        <>
            <header className='sticky z-51  top-0 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-orange-950'>
                <div className='container mx-auto py-4 px-4 flex justify-between items-center'>
                    <div className="flex items-center space-x-3 cursor-pointer" >
                        <House className='h-8 w-8 text-orange-400 drop-shadow-lg' />
                        <h1 className='text-3xl font-extrabold tracking-widest uppercase'>Zee <span className='text-2xl text-orange-400'>store</span></h1>
                    </div>
                    <Link to={'/cart'} className='relative p-3 bg-orange-500/10 rounded-xl hover: bg-orange-400/20 transition duration-200 border border-orange-400/50 shadow-lg cursor-pointer'>
                        <nav><ShoppingBag className='h-6 w-6 text-orange-400 cursor-pointer' /></nav>
                        {cartCount > 0 && (<span className='absolute top-0 ring-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-x-1/2 bg-red-600 rounded-full  min-w-[24px] h-[20px]'>
                            {cartCount}
                        </span>)}
                    </Link>
                </div>

            </header>
        </>
    )
}

export default Navbar