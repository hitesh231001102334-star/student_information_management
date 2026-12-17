export const ALL_DEPARTMENTS = 'All'

export const SORT_OPTIONS = [
  { value: 'default', label: 'Default', description: 'Default Order' },
  { value: 'cgpa-desc', label: 'CGPA: High to Low', description: 'CGPA (High to Low)' },
  { value: 'cgpa-asc', label: 'CGPA: Low to High', description: 'CGPA (Low to High)' },
]

const SORT_COMPARATORS = {
  'cgpa-desc': (a, b) => Number(b.cgpa) - Number(a.cgpa),
  'cgpa-asc': (a, b) => Number(a.cgpa) - Number(b.cgpa),
}

export function getDepartments(students) {
  const unique = Array.from(new Set(students.map((student) => student.department))).sort()
  return [ALL_DEPARTMENTS, ...unique]
}

export function filterAndSortStudents(students, { department, query, sortOrder }) {
  const normalizedQuery = query.trim().toLowerCase()

  const filtered = students.filter((student) => {
    const matchesDepartment =
      department === ALL_DEPARTMENTS || student.department === department
    if (!matchesDepartment) return false
    if (!normalizedQuery) return true

    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.rollNumber.toLowerCase().includes(normalizedQuery)
    )
  })

  const comparator = SORT_COMPARATORS[sortOrder]
  return comparator ? [...filtered].sort(comparator) : filtered
}

export function computePortalStats(visibleStudents, totalCount) {
  const count = visibleStudents.length
  if (count === 0) {
    return [
      { label: 'Showing', value: `0 / ${totalCount}` },
      { label: 'Avg CGPA', value: '—' },
      { label: 'Highest CGPA', value: '—' },
    ]
  }

  const cgpaValues = visibleStudents.map((student) => Number(student.cgpa))
  const average = cgpaValues.reduce((sum, value) => sum + value, 0) / count
  const highest = Math.max(...cgpaValues)

  return [
    { label: 'Showing', value: `${count} / ${totalCount}` },
    { label: 'Avg CGPA', value: average.toFixed(2) },
    { label: 'Highest CGPA', value: highest.toFixed(2) },
  ]
}

export function getSortDescription(sortOrder) {
  const match = SORT_OPTIONS.find((option) => option.value === sortOrder)
  return match ? match.description : SORT_OPTIONS[0].description
}

export function formatCgpa(cgpa) {
  const numeric = Number(cgpa)
  return Number.isFinite(numeric) ? numeric.toFixed(2) : '0.00'
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}
