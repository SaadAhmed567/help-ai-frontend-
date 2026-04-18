import { Link } from 'react-router-dom';
import TagPill from './TagPill';

const RequestCard = ({ request }) => {
  return (
    <div className="request-card card">
      <div className="card-header">
        <div className="pills-row">
          <TagPill label={request.category} variant="category" />
          <TagPill label={`${request.urgency} Urgency`} variant={`urgency-${request.urgency.toLowerCase()}`} />
          {request.status === 'Solved' && <TagPill label="Solved" variant="status-solved" />}
        </div>
      </div>
      <h3 className="card-title">{request.title}</h3>
      <p className="card-desc truncate">{request.description}</p>
      
      <div className="card-tags">
        {request.tags && request.tags.map(tag => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>

      <div className="card-footer">
        <div className="author-info">
          <div className="avatar">
            {request.author?.name ? request.author.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            <div className="author-name">{request.author?.name || 'Unknown User'}</div>
            <div className="author-loc">{request.location || request.author?.location || 'Remote'}</div>
          </div>
        </div>
        <div className="helpers-info">
          <span>{request.helpers?.length || 0} Helpers</span>
          <Link to={`/requests/${request._id}`} className="btn-secondary read-more">
            Open Details
          </Link>
        </div>
      </div>

      <style>{`
        .request-card {
          display: flex;
          flex-direction: column;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .request-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .card-header {
          margin-bottom: 1rem;
        }
        .pills-row {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .card-title {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .card-desc {
          color: var(--text-secondary);
          margin-bottom: 1rem;
          flex-grow: 1;
        }
        .truncate {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }
        .author-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .author-name {
          font-weight: 500;
          font-size: 0.875rem;
        }
        .author-loc {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        .helpers-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .read-more {
          padding: 0.4rem 0.75rem;
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  );
};

export default RequestCard;
