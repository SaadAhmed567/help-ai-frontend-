const AISidebar = ({ categoryStr, urgencyStr, tagsArr, onApply }) => {
  return (
    <div className="ai-sidebar">
      <div className="ai-header">
        <div className="ai-icon">✨</div>
        <h3>HelpHub AI Assistant</h3>
      </div>
      <p className="ai-desc">I'm analyzing your request to help you find the right match faster.</p>
      
      <div className="ai-field">
        <label>Detected Category</label>
        <div className="ai-value">{categoryStr || 'Typing...'}</div>
      </div>
      
      <div className="ai-field">
        <label>Urgency Level</label>
        <div className="ai-value">{urgencyStr || 'Typing...'}</div>
      </div>
      
      <div className="ai-field">
        <label>Suggested Tags</label>
        <div className="ai-tags">
          {tagsArr.length > 0 ? (
            tagsArr.map(tag => <span key={tag} className="tag-pill category">{tag}</span>)
          ) : (
            <span className="text-muted">None detected yet</span>
          )}
        </div>
      </div>

      <button className="btn-secondary apply-btn" onClick={onApply} type="button">
        Apply AI Suggestions
      </button>

      <style>{`
        .ai-sidebar {
          background-color: var(--hero-dark);
          color: white;
          border-radius: 12px;
          padding: 2rem;
          height: 100%;
        }
        .ai-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .ai-icon {
          font-size: 1.5rem;
        }
        .ai-desc {
          color: #A0AAB2;
          font-size: 0.875rem;
          margin-bottom: 2rem;
        }
        .ai-field {
          margin-bottom: 1.5rem;
        }
        .ai-field label {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .ai-value {
          font-weight: 500;
          font-size: 1.125rem;
        }
        .ai-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .text-muted {
          color: #A0AAB2;
          font-size: 0.875rem;
        }
        .apply-btn {
          width: 100%;
          margin-top: 1rem;
          background-color: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .apply-btn:hover {
          background-color: rgba(255,255,255,0.2);
        }
      `}</style>
    </div>
  );
};

export default AISidebar;
