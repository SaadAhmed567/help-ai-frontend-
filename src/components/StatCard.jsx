const StatCard = ({ label, value, description }) => {
  return (
    <div className="stat-card card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {description && <div className="stat-desc">{description}</div>}
      <style>{`
        .stat-card {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .stat-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--accent);
          font-weight: 600;
        }
        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
        }
        .stat-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default StatCard;
