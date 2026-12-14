function StatCard({ label, value, caption, icon }) {
  return (
    <article className="stat-card">
      <div className="stat-topline">
        <span>{label}</span>
        <span className="stat-icon" aria-hidden="true">
          {icon}
        </span>
      </div>
      <p className="stat-number">{value}</p>
      <p className="stat-caption">{caption}</p>
    </article>
  )
}

export default StatCard
