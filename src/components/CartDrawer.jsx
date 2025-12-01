
import React, { useState } from 'react'
import { useCartStore } from '../store/cartStore'

export default function CartDrawer() {
  const [open, setOpen] = useState(false)
  const cartItems = useCartStore(state => state.cartItems)
  const removeFromCart = useCartStore(state => state.removeFromCart)
  const updateQuantity = useCartStore(state => state.updateQuantity)

  return (
    <>
      {/* 固定右上角按钮 */}
      <button
        className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        onClick={() => setOpen(!open)}
      >
        {open ? '关闭购物车' : `购物车 (${cartItems.length})`}
      </button>

      {/* 购物车抽屉 */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-4 z-40 transform transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <h2 className="text-xl font-bold mb-4">购物车</h2>

        {/* 内容滚动 */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-gray-500">购物车为空</p>
          ) : (
            cartItems.map(item => (
              <div
                key={`${item.id}-${item.spec}`}
                className="flex justify-between items-center border-b pb-2 mb-2"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.spec}</p>
                  <p className="text-red-500 font-bold">${item.price}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <input
                    type="number"
                    className="w-16 border px-1 rounded"
                    value={item.quantity}
                    min="1"
                    onChange={(e) =>
                      updateQuantity(item.id, item.spec, parseInt(e.target.value))
                    }
                  />
                  <button
                    className="text-red-500 text-sm hover:underline"
                    onClick={() => removeFromCart(item.id, item.spec)}
                  >
                    删除
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="mt-4 font-semibold text-right">
            总价: $
            {cartItems
              .reduce((acc, cur) => acc + cur.price * cur.quantity, 0)
              .toFixed(2)}
          </div>
        )}
      </div>
    </>
  )
}
