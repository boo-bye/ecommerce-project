import React from 'react'

export default function SortSelect({ sortBy, onSortChange }) {
  return (
    <div className="flex items-center mb-4 gap-2">
      <span className="font-bold">排序：</span>
      <select
        value={sortBy || ''}
        onChange={(e) => onSortChange(e.target.value)}
        className="border px-2 py-1 rounded"
      >
        <option value="">默认</option>
        <option value="price-asc">价格升序</option>
        <option value="price-desc">价格降序</option>
        <option value="sales-desc">销量最高</option>
      </select>
    </div>
  )
}
