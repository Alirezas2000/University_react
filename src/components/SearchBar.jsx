import { useState, useEffect, useRef } from 'react';
import { courses, professors } from '../data/mockData';

function SearchBar({ onSelectCourse, onSelectProfessor }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setShowResults(false);
      return;
    }

    const matchedCourses = courses.filter((c) =>
      c.name.includes(query) || c.code.includes(query)
    );
    const matchedProfs = professors.filter((p) => p.name.includes(query));

    const allResults = [
      ...matchedCourses.map((c) => ({ type: 'course', data: c })),
      ...matchedProfs.map((p) => ({ type: 'professor', data: p })),
    ];

    setResults(allResults);
    setShowResults(true);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target) &&
        resultsRef.current &&
        !resultsRef.current.contains(e.target)
      ) {
        setShowResults(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSelect = (item) => {
    if (item.type === 'course') {
      onSelectCourse(item.data);
    } else {
      onSelectProfessor(item.data);
    }
    setQuery('');
    setShowResults(false);
  };

  return (
    <div className="search-container">
      <div className="search-icon">🔍</div>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="جستجوی نام درس یا استاد..."
        className="search-input"
      />
      {showResults && (
        <div ref={resultsRef} className="results-dropdown">
          {results.length === 0 ? (
            <div className="result-item empty">نتیجه‌ای یافت نشد</div>
          ) : (
            results.map((item, idx) => (
              <div
                key={idx}
                className="result-item"
                onClick={() => handleSelect(item)}
              >
                {item.type === 'course' ? '📚 درس: ' : '👤 استاد: '}
                {item.data.name}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;