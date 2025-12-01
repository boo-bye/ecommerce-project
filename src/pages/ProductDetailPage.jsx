import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { products as allProducts } from '../mock/mockData'
import { useCartStore } from '../store/cartStore'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = allProducts.find(p => p.id === parseInt(id))
  const [selectedSpec, setSelectedSpec] = useState('默认规格')
  const addToCart = useCartStore(state => state.addToCart)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-xl">商品未找到</p>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSpec)
    alert(`已加入购物车: ${product.name} - ${selectedSpec}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          className="mb-4 text-blue-500 font-semibold"
          onClick={() => navigate(-1)}
        >
          返回商品列表
        </button>

        <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded shadow">
          {/* 左侧商品图片 */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={product.img}
              alt={product.name}
              className="w-full max-w-md h-auto object-contain rounded"
            />
          </div>

          {/* 右侧商品信息 */}
          <div className="md:w-1/2 flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-gray-600">分类: {product.category}</p>
            <p className="text-gray-600">销量: {product.sales}</p>
            <p className="text-2xl text-red-500 font-semibold">${product.price}</p>

            {/* 规格选择 */}
            <div className="mt-4">
              <label className="font-bold mr-2">规格：</label>
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
                className="border px-3 py-2 rounded"
              >
                <option>默认规格</option>
                <option>规格A</option>
                <option>规格B</option>
              </select>
            </div>

            {/* 商品描述 */}
            <div className="mt-4">
              <h2 className="font-semibold text-lg mb-1">商品描述</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* 规格信息 */}
            <div className="mt-2">
              <h2 className="font-semibold text-lg mb-1">规格信息</h2>
              <p className="text-gray-700">{product.specs}</p>
            </div>

            <button
              onClick={handleAddToCart}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded text-lg transition"
            >
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
