
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './components/Page/HomePage'
import ProductDetails from './components/Page/ProductDetail'
import Navbar from './components/NavBar'
import Footer from './components/Footer'
import Contact from './components/Page/Contact'

function App() {


  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path="/item/:category/:name" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
