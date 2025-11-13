import React from 'react'

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full px-3 py-2 pr-10 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="absolute right-2 top-0 bottom-0 flex items-center pointer-events-none">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"/>
        </svg>
      </div>
    </div>
  )
}
