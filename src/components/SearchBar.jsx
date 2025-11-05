import React from "react"

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </span>
      <input
        value={value || ''}
        onChange={e => onChange && onChange(e.target.value)}
        placeholder="Search"
        className="w-full border rounded pl-8 pr-2 py-1 text-sm bg-white"
        type="text"
      />
    </div>
  )
}