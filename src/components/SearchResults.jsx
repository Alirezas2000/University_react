function SearchResults({ results, onSelect, selectedId, favorites, onToggleFavorite }) {
  if (results.length === 0) return null

  return (
    <div className="search-results">
      {results.map((item, i) => {
        const data = item.data
        const isFavorite = favorites.some(f => f.id === data.id)
        const isSelected = selectedId === data.id

        return (
          <div 
            key={i} 
            className={`result-card ${isSelected ? 'selected' : ''}`}
            onClick={() => item.type === 'course' && onSelect(data)}
          >
            <img 
              src={data.image || 'https://via.placeholder.com/80'} 
              alt={data.name}
              className="result-image"
            />
            <div className="result-info">
              <div className="result-name">
                {data.icon && <span>{data.icon}</span>} {data.name}
              </div>
              {item.type === 'course' && (
                <div className="result-status">
                  <span className="status-dot green"></span>
                  {data.theory + data.practice} واحد - {data.professor}
                </div>
              )}
            </div>
            <div className="result-actions">
              <button 
                className="eye-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  item.type === 'course' && onSelect(data)
                }}
              >
                👁️
              </button>
              {item.type === 'course' && (
                <button 
                  className="favorite-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleFavorite(data)
                  }}
                >
                  {isFavorite ? '❤️' : '♡'}
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SearchResults