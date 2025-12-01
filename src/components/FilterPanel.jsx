import React from 'react'

export default function FilterPanel({ filters, onFilterChange }) {
  const categories = ['all', 'electronics', 'clothing', 'home', 'beauty']

  return (
    <div className="border p-4 rounded mb-4">
      <h3 className="font-bold mb-2">分类筛选</h3>
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onFilterChange({ category: cat })}
            className={`px-2 py-1 border rounded ${filters.category === cat ? 'bg-blue-500 text-white' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <h3 className="font-bold mt-4 mb-2">价格区间</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onFilterChange({ priceRange: [0, 50] })}
          className={`px-2 py-1 border rounded ${filters.priceRange[0]===0 && filters.priceRange[1]===50 ? 'bg-blue-500 text-white' : ''}`}
        >
          0-50
        </button>
        <button
          onClick={() => onFilterChange({ priceRange: [50, 100] })}
          className={`px-2 py-1 border rounded ${filters.priceRange[0]===50 && filters.priceRange[1]===100 ? 'bg-blue-500 text-white' : ''}`}
        >
          50-100
        </button>
        <button
          onClick={() => onFilterChange({ priceRange: [0, 1000] })}
          className={`px-2 py-1 border rounded ${filters.priceRange[0]===0 && filters.priceRange[1]===1000 ? 'bg-blue-500 text-white' : ''}`}
        >
          全部
        </button>
      </div>
    </div>
  )
}
