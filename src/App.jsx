import { useMemo, useState } from 'react'
import Header from './components/Header'
import StudentList from './components/StudentList'
import Footer from './components/Footer'
import { INITIAL_STUDENTS, PORTAL_INFO } from './data/students'
import {
  ALL_DEPARTMENTS,
  SORT_OPTIONS,
  computePortalStats,
  filterAndSortStudents,
  getDepartments,
  getSortDescription,
} from './utils/students'
import './App.css'

function App({ students = INITIAL_STUDENTS, portalInfo = PORTAL_INFO }) {
  const [sortOrder, setSortOrder] = useState('default')
  const [selectedDepartment, setSelectedDepartment] = useState(ALL_DEPARTMENTS)
  const [searchQuery, setSearchQuery] = useState('')

  const departments = useMemo(() => getDepartments(students), [students])

  const visibleStudents = useMemo(
    () =>
      filterAndSortStudents(students, {
        department: selectedDepartment,
        query: searchQuery,
        sortOrder,
      }),
    [students, selectedDepartment, searchQuery, sortOrder]
  )

  const headerStats = useMemo(
    () => computePortalStats(visibleStudents, students.length),
    [visibleStudents, students.length]
  )

  const handleResetFilters = () => {
    setSortOrder('default')
    setSelectedDepartment(ALL_DEPARTMENTS)
    setSearchQuery('')
  }

  return (
    <div className="portal-shell">
      <Header
        institution={portalInfo.institution}
        academicTerm={portalInfo.academicTerm}
        title={portalInfo.title}
        subtitle={portalInfo.subtitle}
        stats={headerStats}
      />

      <main className="portal-main">
        <StudentList
          students={visibleStudents}
          sortOrder={sortOrder}
          sortOptions={SORT_OPTIONS}
          onSortChange={setSortOrder}
          departments={departments}
          selectedDepartment={selectedDepartment}
          onDepartmentChange={setSelectedDepartment}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
        />
      </main>

      <Footer
        copyrightText={portalInfo.copyrightText}
        academicTerm={portalInfo.academicTerm}
        visibleCount={visibleStudents.length}
        totalCount={students.length}
        sortLabel={getSortDescription(sortOrder)}
      />
    </div>
  )
}

export default App
