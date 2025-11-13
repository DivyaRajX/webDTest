import React from 'react'
import ProductCard from '../components/ProductCard'

export default function Home({ products }) {
  return (
    <div className="max-w-container mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold">Store</h1>
        <p className="text-gray-500 mt-2">Buy with web3 wallet!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">No products found.</div>
        ) : (
          products.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  )
}
