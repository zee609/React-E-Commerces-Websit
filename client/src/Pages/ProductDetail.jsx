import { useParams, Link } from 'react-router-dom';
import { initialproduct } from '../data/product';
import { useState, useEffect } from 'react';
import { ChevronLeft, Tag, Zap, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [Product, setProduct] = useState(null);

    useEffect(() => {
        const foundProduct = initialproduct.find((data) => String(data.id) === String(id));
        setProduct(foundProduct || null);
    }, [id]);

    const { AddToCart } = useCart();
    return (
        <div className="container mx-auto px-4 md:px-8 bg-gray-800 min-h-screen rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800 text-white">
            <Link to="/" className="inline-block mb-6">
                <button
                    type="button"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 border border-orange-500 grow shadow-md
                     shadow-orange-800 hover:bg-gray-600 text-gray-100 transition cursor-pointer"
                >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to All Products</span>
                </button>
            </Link>

            {Product ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="w-full">
                        <img
                            src={Product.image}
                            alt={Product.name}
                            className="w-[400px] h-[400px] object-containect- rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800"
                        />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">{Product.name}</h1>

                        <p className='text-3xl font-extrabold text-orange-400 mb-2 mr-3'>₨ {Product.priceCents.toFixed(3)}</p>

                        <h2 className='text-xl font-bold text-gray-300 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2'>
                            <Tag className='w-5 h-5 text-orange-500' />
                            <span>Product overview</span>
                        </h2>

                        <p className=' text-lg text-gray-500 leading-relaxed mb-3'>{Product.description}</p>

                        <ul className='space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border border-gray-700'>
                            <li className='flex items-center space-x-3 text-lg'><Zap className=' text-orange-600 w-5 h-5' />
                                <span>High Quality , Professional Grade Materials</span>
                            </li>
                            <li className='flex items-center space-x-3 text-lg'><Zap className=' text-orange-600 w-5 h-5' />
                                <span>Comprehensive 1 Year Manufacture Warrenty</span>
                            </li>
                            <li className='flex items-center space-x-3 text-lg'><Zap className=' text-orange-600 w-5 h-5' />
                                <span>Immediate Shipping For In-Stock Items</span>
                            </li>
                        </ul>
                        <div className='mt-5 space-y-4 flex justify-center items-center flex-col'>
                            <button onClick={() => AddToCart(Product)} className=" w-full py-3 px-3 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex  items-center -space-x-2 transform hover:ring-4 hover:ring-pink-600/50 uppercase tracking-wider">
                                <ShoppingCart className='w-5 h-5 ml-45' />
                                <p className="px-8 " >Add To Cart
                                </p>
                            </button>
                            <Link to={"/"} className='" w-full py-3 px-3 border border-orange-600 text-white font-bold rounded-full  cursor-pointer transition duration-300 flex justify-center items-center -space-x-2 transform hover:ring-4 hover:ring-gray-900/50 uppercase tracking-wider"'>
                                Keep Shopping
                            </Link>
                        </div>

                    </div>


                </div>
            ) : (
                <p className="text-gray-400">Product not found.</p>
            )}
        </div>

    );
};

export default ProductDetail;