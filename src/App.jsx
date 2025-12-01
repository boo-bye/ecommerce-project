import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartDrawer from './components/CartDrawer'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductListPage openCart={() => setCartOpen(true)} />} />
        <Route path="/product/:id" element={<ProductDetailPage openCart={() => setCartOpen(true)} />} />
      </Routes>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </BrowserRouter>
  )
}
