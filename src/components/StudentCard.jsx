import { useState } from 'react'
import { formatCgpa, getInitials } from '../utils/students'

function StudentAvatar({ photo, name }) {
  const [hasError, setHasError] = useState(false)

  if (!photo || hasError) {
    return (
      <div className="student-card__avatar-fallback" aria-label={`${name} initials`}>
        {getInitials(name)}
      </div>
    )
  }

  return (
    <img
      className="student-card__photo"
      src={photo}
      alt={name}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  )
}

function StudentCard({
  name,
  rollNumber,
  department,
  semester,
  cgpa,
  photo = '',
  rank = null,
}) {
  const details = [
    { label: 'Department', value: department },
    { label: 'Semester', value: semester },
    { label: 'CGPA', value: `${formatCgpa(cgpa)} / 10.0`, isCgpa: true },
  ]

  return (
    <article className="student-card" aria-label={`Student record for ${name}`}>
      <div className="student-card__header">
        <div className="student-card__avatar-wrap">
          <StudentAvatar key={photo} photo={photo} name={name} />
        </div>

        <div className="student-card__identity">
          <div className="student-card__title-row">
            <h2 className="student-card__name">{name}</h2>
            {typeof rank === 'number' && (
              <span className="student-card__rank" title="Rank by CGPA">
                #{rank}
              </span>
            )}
          </div>
          <p className="student-card__roll">{rollNumber}</p>
        </div>
      </div>

      <dl className="student-card__details">
        {details.map((item) => (
          <div key={item.label} className="detail-row">
            <dt>{item.label}</dt>
            <dd className={item.isCgpa ? 'detail-row__cgpa' : undefined}>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export default StudentCard
