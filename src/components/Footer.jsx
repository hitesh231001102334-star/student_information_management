function Footer({ copyrightText, academicTerm, visibleCount, totalCount, sortLabel }) {
  return (
    <footer className="portal-footer">
      <div className="portal-footer__inner">
        <p>
          {copyrightText} &middot; {academicTerm}
        </p>
        <p className="portal-footer__status">
          Showing {visibleCount} of {totalCount} students &middot; {sortLabel}
        </p>
      </div>
    </footer>
  )
}

export default Footer
