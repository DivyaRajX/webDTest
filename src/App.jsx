import React, { useEffect, useState, useMemo } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import { fetchProducts } from './services/api'

export default function App() {
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProducts()
      .then((data) => {
        if (!mounted) return
        setAllProducts(data)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message)
      })
      .finally(() => {
        if (!mounted) return
        setLoading(false)
      })

    return () => { mounted = false }
  }, [])

  // filter memoized by query and product list
  const products = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allProducts
    return allProducts.filter((p) => {
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      )
    })
  }, [allProducts, query])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header query={query} setQuery={setQuery} />

      <main>
        {loading ? (
          <div className="max-w-container mx-auto px-4 py-20 text-center text-gray-500">Loading products…</div>
        ) : error ? (
          <div className="max-w-container mx-auto px-4 py-20 text-center text-red-500">Error: {error}</div>
        ) : (
          <Home products={products} />
        )}
      </main>
    </div>
  )
}
