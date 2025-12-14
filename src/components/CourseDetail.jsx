function CourseDetail({ course, onAddToSelected, isSelected }) {
  return (
    <div className="course-detail-panel">
      <h2>جزئیات درس</h2>
      <div className="detail-content">
        <img src={course.image || 'https://via.placeholder.com/200'} alt={course.name} className="detail-image" />
        <h3>{course.icon} {course.name}</h3>
        <p><strong>کد:</strong> {course.code}</p>
        <p><strong>واحد نظری:</strong> {course.theory}</p>
        <p><strong>واحد عملی:</strong> {course.practice}</p>
        <p><strong>مجموع واحد:</strong> {course.theory + course.practice}</p>
        <p><strong>استاد:</strong> {course.professor}</p>
        <p><strong>زمان امتحان:</strong> {course.exam}</p>
        <button 
          onClick={() => onAddToSelected(course)}
          disabled={isSelected}
          className="add-btn"
        >
          {isSelected ? 'اضافه شده' : 'افزودن به لیست انتخابی'}
        </button>
      </div>
    </div>
  )
}

export default CourseDetail