import { createContext, useContext, useMemo, useState } from "react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
const cardContext = createContext();
import { initialproduct } from "../data/product";


export const Cartprovide = (props) => {
    const products = initialproduct;

    const [cart, setCart] = useState([]);
    //add cart function 
    const AddToCart = (product) => {
        toast.success('Item Added to Cart', {
            position: "top-right",
            autoClose: 1480,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((PrevCart) => {
            const existingItems = PrevCart.find(item => item.id === product.id);
            if (existingItems) {
                return PrevCart.map(item => item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            } else {
                return [...PrevCart, { ...product, quantity: 1 }]
            }
        });
    };

    //remove the cart item


    const RemoverFromCart = (productId, RemoverAll = false) => {
        toast.error('Item Removed the Cart', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((PrevCart) => {
            const existingItems = PrevCart.find((item) => item.id === productId);

            if (!existingItems) {
                return PrevCart
            }

            if (RemoverAll || existingItems.quantity === 1) {
                return PrevCart.filter(item => item.id !== productId
                );
            } else {
                return PrevCart.map((item) => item.id === productId ? {
                    ...item, quantity: item.quantity - 1
                } : item)
            }
        });
    };

    // clear cart
    const clearCart = () => setCart([]);

    // count number cart
    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])

    //total cart price

    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.priceCents * item.quantity, 0), [cart]
    );

    console.log("my cart =", cart);


    return (
        <cardContext.Provider value={{ products, cart, AddToCart, RemoverFromCart, cartTotal, clearCart, cartCount }}>{props.children}</cardContext.Provider>
    );
};
export const useCart = () => useContext(cardContext);
