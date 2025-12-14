import { useState } from 'react'
import { courses, professors } from '../data/mockData'

function Header({ onSearch, totalResults, favoriteCount }) {
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)

    if (value.trim() === '') {
      onSearch('', [])
      return
    }

    const matchedCourses = courses.filter(c => 
      c.name.toLowerCase().includes(value.toLowerCase()) ||
      c.code.toLowerCase().includes(value.toLowerCase())
    )

    const matchedProfs = professors.filter(p => 
      p.name.toLowerCase().includes(value.toLowerCase())
    )

    const results = [
      ...matchedCourses.map(c => ({ type: 'course', data: c })),
      ...matchedProfs.map(p => ({ type: 'prof', data: p }))
    ]

    onSearch(value, results)
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          LOGO 📚
        </div>
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="search..."
          className="search-input"
        />
        <div className="results-count">
          Found {totalResults} items
        </div>
        <div className="favorites">
          ❤️ {favoriteCount}
        </div>
      </div>
    </header>
  )
}

export default Header