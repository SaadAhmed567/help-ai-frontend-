import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TagPill from '../components/TagPill';
import api from '../services/api';

const RequestDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await api.get(`/requests/${id}`);
        setRequest(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  const handleHelp = async () => {
    try {
      const res = await api.put(`/requests/${id}/help`);
      setRequest(res.data);
      // Wait for re-fetch to get populated helpers or optimistic UI
      const refreshRes = await api.get(`/requests/${id}`);
      setRequest(refreshRes.data);
      alert('You are now a helper on this request!');
    } catch (error) {
      console.error(error);
      alert('Could not process action.');
    }
  };

  const handleSolve = async () => {
    try {
      const res = await api.put(`/requests/${id}/solve`);
      setRequest(prev => ({ ...prev, status: 'Solved' }));
      alert('Request marked as solved! Trust points awarded to all helpers.');
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <> <Navbar/> <div className="container" style={{paddingTop: '2rem'}}>Loading...</div> </>;
  if (!request) return <> <Navbar/> <div className="container" style={{paddingTop: '2rem'}}>Request not found</div> </>;

  const isAuthor = user?._id === request.author._id || user?.id === request.author._id;
  const isHelper = request.helpers.some(h => h._id === user?._id || h._id === user?.id);

  return (
    <>
      <Navbar />
      <div className="hero-section dark" style={{ backgroundColor: 'var(--hero-dark)', color: 'white', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <TagPill label={request.category} variant="category" />
            <TagPill label={`${request.urgency} Urgency`} variant={`urgency-${request.urgency.toLowerCase()}`} />
            <TagPill label={request.status} variant={request.status === 'Solved' ? 'status-solved' : 'default'} />
          </div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{request.title}</h1>
          <p style={{ fontSize: '1.25rem', color: '#A0AAB2', maxWidth: '800px' }}>{request.description}</p>
        </div>
      </div>

      <div className="container req-layout">
        <div className="req-main">
          
          <div className="ai-summary-card card">
            <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem', fontSize: '0.875rem', textTransform: 'uppercase' }}>
              ✨ AI Summary
            </h4>
            <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>{request.aiSummary || 'No AI summary generated for this request.'}</p>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Tags</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {request.tags && request.tags.map(tag => (
                 <TagPill key={tag} label={tag} />
              ))}
              {request.tags.length === 0 && <span className="text-muted">No tags provided</span>}
            </div>
          </div>

          <div className="actions-section" style={{ marginTop: '3rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Actions</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {!isAuthor && request.status === 'Open' && !isHelper && user && (
                <button className="btn-primary" onClick={handleHelp}>I can help (+5 pts)</button>
              )}
              {isHelper && request.status === 'Open' && (
                <span className="btn-secondary" style={{ cursor: 'default' }}>You are helping</span>
              )}
              {isAuthor && request.status === 'Open' && (
                <button className="btn-primary" onClick={handleSolve}>Mark as Solved</button>
              )}
              {!user && (
                <Link to="/login" className="btn-primary">Login to offer help</Link>
              )}
            </div>
          </div>

        </div>

        <div className="req-sidebar">
          
          <div className="card side-card" style={{ marginBottom: '1.5rem' }}>
            <div className="side-label">Requester</div>
            <div className="profile-row">
              <div className="profile-avatar">{request.author.name.charAt(0)}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{request.author.name}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{request.author.location || 'Unknown location'}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '0.25rem', fontWeight: 600 }}>
                  Trust Score: {request.author.trustScore}
                </div>
              </div>
            </div>
          </div>

          <div className="card side-card">
            <div className="side-label" style={{ marginBottom: '1rem' }}>People ready to support ({request.helpers.length})</div>
            {request.helpers.length === 0 && <p className="text-muted" style={{ fontSize: '0.875rem' }}>No helpers yet.</p>}
            
            <div className="helpers-list">
              {request.helpers.map(helper => (
                <div key={helper._id} className="helper-item">
                  <div className="profile-row">
                    <div className="profile-avatar sm">{helper.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{helper.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Trust: {helper.trustScore}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      <style>{`
        .req-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
          padding-top: 3rem;
          padding-bottom: 5rem;
        }
        .ai-summary-card {
           background-color: rgba(30, 140, 122, 0.05);
           border-color: rgba(30, 140, 122, 0.2);
        }
        .side-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-secondary);
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }
        .profile-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .profile-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: var(--hero-dark);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          font-weight: 600;
        }
        .profile-avatar.sm {
          width: 32px;
          height: 32px;
          font-size: 1rem;
        }
        .helpers-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .helper-item {
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .helper-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        @media (max-width: 768px) {
          .req-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default RequestDetail;
