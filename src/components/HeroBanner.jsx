const HeroBanner = ({ title, subtitle, variant = 'dark', children }) => {
  return (
    <div className={`hero-banner ${variant}`}>
      <div className="hero-content">
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
      <style>{`
        .hero-banner {
          padding: 4rem 2rem;
          border-radius: 20px;
          margin-bottom: 2rem;
          text-align: center;
        }
        .hero-banner.dark {
          background-color: var(--hero-dark);
          color: white;
        }
        .hero-banner.light {
          background-color: var(--card-bg);
          border: 1px solid var(--border);
          color: var(--text-primary);
        }
        .hero-banner h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        .subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 2rem auto;
        }
        .hero-banner.dark .subtitle {
          color: #A0AAB2;
        }
        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
      `}</style>
    </div>
  );
};

export default HeroBanner;
