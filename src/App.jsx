import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './page/Home.jsx'
import Landing from './page/Landing.jsx'
import Product from './page/Product.jsx'

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '16px', padding: '16px 24px', background: '#fff' }}>
        <Link to="/">Landing</Link>
        <Link to="/home">Home</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Product />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
