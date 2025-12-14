function SelectedCourses({ courses, onRemove }) {
  const totalUnits = courses.reduce((sum, c) => sum + c.theory + c.practice, 0)

  return (
    <div className="selected-courses-panel">
      <h2>لیست دروس انتخابی</h2>
      {courses.length === 0 ? (
        <p className="empty">هیچ درسی انتخاب نشده</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>کد</th>
                <th>نام درس</th>
                <th>واحد</th>
                <th>استاد</th>
                <th>حذف</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.id}>
                  <td>{c.code}</td>
                  <td>{c.name}</td>
                  <td>{c.theory + c.practice}</td>
                  <td>{c.professor}</td>
                  <td>
                    <button onClick={() => onRemove(c.id)} className="remove-btn">
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="total">
            مجموع واحدها: <strong>{totalUnits}</strong>
            {totalUnits > 20 && <span className="warning"> (بیش از حد مجاز!)</span>}
          </div>
        </>
      )}
    </div>
  )
}

export default SelectedCourses