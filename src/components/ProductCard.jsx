import React from 'react'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border">
      <div className="product-image-wrap h-72 flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
        <img src={product.image} alt={product.title} className="max-h-56 object-contain p-6" />
        <div className="product-image-fade"></div>
      </div>

      <div className="p-5">
        <h3 className="text-center font-semibold text-sm mb-2 line-clamp-2">{product.title}</h3>
        <div className="text-center text-gray-500 mb-3">${product.price.toFixed(2)} USD</div>

        <div className="flex justify-center">
          <button className="bg-black text-white px-6 py-2 rounded-md w-full max-w-xs">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}
