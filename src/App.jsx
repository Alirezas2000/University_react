import { useState } from 'react'
import Header from './components/Header'
import SearchResults from './components/SearchResults'
import CourseDetail from './components/CourseDetail'
import SelectedCourses from './components/SelectedCourses'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedCourses, setSelectedCourses] = useState([])
  const [favorites, setFavorites] = useState([])

  const handleSearch = (query, results) => {
    setSearchQuery(query)
    setSearchResults(results)
  }

  const handleSelectCourse = (course) => {
    setSelectedCourse(course)
  }

  const handleAddToSelected = (course) => {
    if (!selectedCourses.find(c => c.id === course.id)) {
      setSelectedCourses([...selectedCourses, course])
    }
  }

  const handleRemoveFromSelected = (id) => {
    setSelectedCourses(selectedCourses.filter(c => c.id !== id))
  }

  const handleToggleFavorite = (course) => {
    if (favorites.find(c => c.id === course.id)) {
      setFavorites(favorites.filter(c => c.id !== course.id))
    } else {
      setFavorites([...favorites, course])
    }
  }

  const totalResults = searchResults.filter(r => r.type === 'course' || r.type === 'prof').length

  return (
    <div className="app dark-mode">
      <Header 
        onSearch={handleSearch} 
        totalResults={totalResults}
        favoriteCount={favorites.length}
      />

      <div className="main-layout">
        <div className="left-panel">
          <SearchResults 
            results={searchResults}
            onSelect={handleSelectCourse}
            selectedId={selectedCourse?.id}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>

        <div className="right-panel">
          {selectedCourse ? (
            <CourseDetail 
              course={selectedCourse}
              onAddToSelected={handleAddToSelected}
              isSelected={selectedCourses.some(c => c.id === selectedCourse.id)}
            />
          ) : (
            <div className="no-selection">
              <p>هیچ درسی انتخاب نشده...</p>
            </div>
          )}

          <SelectedCourses 
            courses={selectedCourses}
            onRemove={handleRemoveFromSelected}
          />
        </div>
      </div>
    </div>
  )
}

export default App