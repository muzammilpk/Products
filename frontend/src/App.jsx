import React from 'react'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes,Route,NavLink} from 'react-router-dom'
import Home from './pages/Home'
import AddProduct from './components/AddProduct'
const App = () => {

  
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/addproduct" element={<AddProduct />} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App
