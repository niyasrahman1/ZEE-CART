import { useState } from 'react'
import './App.css'
import Appliances from './Pages/Appliances'
import Cart from './Pages/Cart'
import Categories from './Pages/Categories'
import Clothes from './Pages/Clothes'
import Orders from './Pages/Orders'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Profile from './Pages/Profile'
import { ToastContainer } from 'react-toastify';
import Register from './Pages/Register'
import Home from './Pages/Home'
import Books from './Pages/Books'
import About from './Pages/About'
import Electronics from './Pages/Electronics'




function App() {

  const [searchText, setSearchText] = useState("");


  return (
    <>
      <Navbar searchText={searchText}
        setSearchText={setSearchText} />
      <Routes>

        <Route path='/' element={<Home searchText={searchText} />} />
        <Route path='/about' element={<About />} />
        <Route
          path="/appliances"
          element={<Appliances searchText={searchText} />}
        />
        <Route path='/books' element={<Books searchText={searchText} />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/clothes' element={<Clothes searchText={searchText} />} />
        <Route path='/electronics' element={<Electronics searchText={searchText} />} />
        <Route path='/login' element={<Login />} />
        <Route path='/orders' element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

    </>
  )
}

export default App
