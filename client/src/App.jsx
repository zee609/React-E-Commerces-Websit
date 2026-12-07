import React from 'react'
import Productlist from '../src/Pages/ProductList'
import ProductDetail from '../src/Pages/ProductDetail'
import Card from '../src/Pages/Cart'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from '../src/components/Navbar'
import CheckOut from '../src/Pages/CheckOut'
import Footer from '../src/components/Footer'
import { ToastContainer, toast, Bounce } from 'react-toastify';


const App = () => {
  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={1480}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className='min-h-screen bg-gray-950 font-sans'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Productlist />} />
          <Route path='/product/:id' element={<ProductDetail />} />
          <Route path='/cart' element={<Card />} />
          <Route path='/checkout' element={<CheckOut />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App