import { useState, useEffect, useRef } from 'react'
import './SearchSort.css'

const DEBOUNCE_MS = 350

const SearchSort = ({ search, onSearchChange, sort, onSortChange }) => {
  const [inputValue, setInputValue] = useState(search)
  const debounceTimer = useRef(null)

  useEffect(() => {
    setInputValue(search)
  }, [search])

  const handleInputChange = (event) => {
    const value = event.target.value
    setInputValue(value)

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    debounceTimer.current = setTimeout(() => {
      onSearchChange(value)
    }, DEBOUNCE_MS)
  }

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [])

  return (
    <div className="search-sort-bar">
      <div className="search-sort-field">
        <input
          type="text"
          placeholder="Name or service…"
          aria-label="Search referrals"
          value={inputValue}
          onChange={handleInputChange}
        />
      </div>

      <div className="search-sort-field">
        <label htmlFor="sort-select">
          Sort by date
          <select
            id="sort-select"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
      </div>
    </div>
  )
}

export default SearchSort