import React, { useState } from 'react'
import ProductCard from '../components/ProductCard'
import FilterPanel from '../components/FilterPanel'
import SortSelect from '../components/SortSelect'
import { products as allProducts } from '../mock/mockData'
import Pagination from '../components/Pagination'

export default function ProductListPage({ openCart }) {
  const [filters, setFilters] = useState({ category: 'all', priceRange: [0, 1000] })
  const [sortBy, setSortBy] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 8

  const handleFilterChange = (newFilter) => {
    setFilters(prev => ({ ...prev, ...newFilter }))
    setCurrentPage(1)
  }

  const handleSortChange = (sort) => {
    setSortBy(sort)
    setCurrentPage(1)
  }

  let filteredProducts = allProducts.filter(p => {
    const matchCategory = filters.category === 'all' || p.category === filters.category
    const matchPrice = p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    return matchCategory && matchPrice
  })

  if (sortBy === 'price-asc') filteredProducts.sort((a,b) => a.price - b.price)
  else if (sortBy === 'price-desc') filteredProducts.sort((a,b) => b.price - a.price)

  const totalPages = Math.ceil(filteredProducts.length / pageSize)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">商品列表</h1>

        <div className="flex flex-col md:flex-row gap-6">
          <aside className="w-full md:w-1/4 bg-white p-4 rounded shadow">
            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          <main className="w-full md:w-3/4 flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
              <SortSelect sortBy={sortBy} onSortChange={handleSortChange} />
              <div className="text-gray-600">{`共 ${filteredProducts.length} 件商品`}</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {paginatedProducts.map(p => (
                <ProductCard key={p.id} product={p} openCart={openCart} />
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
