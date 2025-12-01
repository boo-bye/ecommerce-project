import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product }) {
  const navigate = useNavigate()

  return (
    <div
      className="border rounded hover:shadow-lg transition cursor-pointer flex flex-col"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <img src={product.img} alt={product.name} className="w-full h-48 object-cover rounded-t" />
      <h3 className="font-semibold text-lg truncate">{product.name}</h3>
      <p className="text-red-500 font-bold mt-2">${product.price}</p>
    </div>
  )
}

