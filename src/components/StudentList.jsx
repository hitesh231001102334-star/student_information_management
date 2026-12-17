import StudentCard from './StudentCard'

function StudentList({
  students,
  sortOrder,
  sortOptions,
  onSortChange,
  departments,
  selectedDepartment,
  onDepartmentChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
}) {
  const isSortedByCgpa = sortOrder === 'cgpa-desc' || sortOrder === 'cgpa-asc'

  return (
    <section className="student-section" aria-label="Student directory">
      <div className="toolbar">
        <div className="toolbar__field toolbar__field--search">
          <label className="field-label" htmlFor="student-search">
            Search
          </label>
          <input
            id="student-search"
            type="search"
            className="text-input"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Name or roll number"
          />
        </div>

        <div className="toolbar__field">
          <label className="field-label" htmlFor="department-filter">
            Department
          </label>
          <select
            id="department-filter"
            className="select-input"
            value={selectedDepartment}
            onChange={(event) => onDepartmentChange(event.target.value)}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department === 'All' ? 'All Departments' : department}
              </option>
            ))}
          </select>
        </div>

        <div className="toolbar__field toolbar__field--sort">
          <span className="field-label">Sort by CGPA</span>
          <div className="sort-group" role="group" aria-label="Sort students by CGPA">
            {sortOptions.map((option) => {
              const isActive = sortOrder === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  className={`sort-btn${isActive ? ' sort-btn--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => onSortChange(option.value)}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <h2>No matching student records</h2>
          <p>Adjust your search query or department filter to view students.</p>
          <button type="button" className="reset-btn" onClick={onResetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student, index) => (
            <StudentCard
              key={student.id}
              name={student.name}
              rollNumber={student.rollNumber}
              department={student.department}
              semester={student.semester}
              cgpa={student.cgpa}
              photo={student.photo}
              rank={isSortedByCgpa ? index + 1 : null}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default StudentList
