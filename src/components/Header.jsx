import React from 'react'
import SearchBar from './SearchBar'

export default function Header({ query, setQuery }) {
  return (
    <header className="bg-white border-b">
      <div className="max-w-container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold flex items-center gap-2">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 6l3 14h12l3-14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Web3 Shopping Cart</span>
          </div>
        </div>

        <div className="w-80">
          <SearchBar query={query} setQuery={setQuery} />
        </div>
      </div>
    </header>
  )
}
