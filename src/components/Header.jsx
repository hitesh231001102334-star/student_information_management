function Header({ institution, academicTerm, title, subtitle, stats = [] }) {
  return (
    <header className="portal-header">
      <div className="portal-header__inner">
        <div className="portal-header__copy">
          <p className="portal-header__meta">
            <span>{institution}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{academicTerm}</span>
          </p>
          <h1 className="portal-title">{title}</h1>
          <p className="portal-subtitle">{subtitle}</p>
        </div>

        {stats.length > 0 && (
          <dl className="portal-stats" aria-label="Portal summary">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <dt className="stat-item__label">{stat.label}</dt>
                <dd className="stat-item__value">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  )
}

export default Header
