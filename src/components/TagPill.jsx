const TagPill = ({ label, variant = 'default' }) => {
  return (
    <span className={`tag-pill ${variant}`}>
      {label}
      <style>{`
        .tag-pill {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 500;
          white-space: nowrap;
        }
        .tag-pill.default {
          background-color: var(--tag-bg);
          color: var(--text-secondary);
        }
        .tag-pill.category {
          background-color: rgba(30, 140, 122, 0.1);
          color: var(--accent);
        }
        .tag-pill.urgency-high {
          background-color: #fee2e2;
          color: #b91c1c;
        }
        .tag-pill.urgency-medium {
          background-color: #fef3c7;
          color: #b45309;
        }
        .tag-pill.urgency-low {
          background-color: #d1fae5;
          color: #047857;
        }
        .tag-pill.status-solved {
          background-color: var(--hero-dark);
          color: white;
        }
      `}</style>
    </span>
  );
};

export default TagPill;
