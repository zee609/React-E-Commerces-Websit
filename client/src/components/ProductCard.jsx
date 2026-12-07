import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from 'lucide-react'

import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
    const { AddToCart } = useCart();
    return (
        <>
            <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full transition duration-500 transform border-y-gray-800 hover:scale-[1.03] hover:shadow-orange-900/40">
                <Link
                    to={`/product/${product.id}`}
                    className="relative cursor-pointer overflow-hidden"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-46  object-center transition duration-500 group-hover:scale-110 opacity-90"
                    />
                    <div className="absolute bottom-0 left-0 bg-orange-600/90 text-white px-5 py-2 text-xl font-extrabold rounded-tr-xl shadow-lg">
                        ₨ {product.priceCents.toFixed(3)}
                    </div>
                </Link>
                <div className="flex flex-col grow p-5">
                    <Link to={`/product/${product.id}`}>
                        <h3 className="text-xl font-extrabold text-white mb-2 cursor-pointer hover:text-orange-400 transition duration-200 line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>
                    <p className="text-gray-200 text-sm mb-4 line-clamp-3 flex grow">
                        {product.description}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mb-4">
                        <span className="px-3 py-1 bg-gray-800  border border-gray-700 rounded-full font-semibold">
                            {product.category}
                        </span>
                    </div>
                    <button onClick={() => AddToCart(product)} className="mx-auto w-full py-3 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex  items-center -space-x-3 transform hover:ring-4 hover:ring-pink-600/50 uppercase tracking-wider">
                        <ShoppingCart className='w-5 h-5 ml-8' />

                        <p className="px-8 " >Add To Cart
                        </p>
                    </button>
                </div>

            </div>
        </>
    );
};

export default ProductCard;
