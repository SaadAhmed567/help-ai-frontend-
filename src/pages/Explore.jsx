import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import RequestCard from '../components/RequestCard';
import api from '../services/api';

const Explore = () => {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({ category: '', urgency: '', location: '', status: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        let qs = '?';
        if (filters.category) qs += `category=${filters.category}&`;
        if (filters.urgency) qs += `urgency=${filters.urgency}&`;
        if (filters.status) qs += `status=${filters.status}&`;
        if (filters.location) qs += `location=${filters.location}&`;
        
        const res = await api.get(`/requests${qs}`);
        setRequests(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    const debounceTimer = setTimeout(fetchRequests, 300);
    return () => clearTimeout(debounceTimer);
  }, [filters]);

  return (
    <>
      <Navbar />
      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title="Explore the Community Graph" 
          subtitle="Browse help requests with filterable community context."
          variant="light"
        />

        <div className="explore-layout">
          <aside className="filters-sidebar card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Filters</h3>
            
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="label">Category</label>
              <select 
                className="input-field"
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                <option value="">All Categories</option>
                <option value="Web Development">Web Development</option>
                <option value="Design">Design</option>
                <option value="Career">Career</option>
                <option value="Community">Community</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="label">Urgency</label>
              <select 
                className="input-field"
                value={filters.urgency}
                onChange={(e) => setFilters({...filters, urgency: e.target.value})}
              >
                <option value="">All Urgencies</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="label">Status</label>
              <select 
                className="input-field"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="">All Statuses</option>
                <option value="Open">Open</option>
                <option value="Solved">Solved</option>
              </select>
            </div>

            <div className="form-group">
              <label className="label">Location</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Search location..."
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              />
            </div>

            <button 
              className="btn-secondary w-full" 
              style={{ marginTop: '1.5rem' }}
              onClick={() => setFilters({ category: '', urgency: '', location: '', status: '' })}
            >
              Clear Filters
            </button>
          </aside>

          <section className="feed-section">
            {loading ? (
              <p>Loading requests...</p>
            ) : requests.length > 0 ? (
              <div className="feed-grid">
                {requests.map(req => <RequestCard key={req._id} request={req} />)}
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                <h3>No requests found</h3>
                <p className="text-muted" style={{ marginTop: '0.5rem' }}>Try adjusting your filters to see more results.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <style>{`
        .explore-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2rem;
        }
        .filters-sidebar {
          align-self: start;
          position: sticky;
          top: 100px;
        }
        .feed-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }
        .w-full { width: 100%; }
        @media (max-width: 768px) {
          .explore-layout {
            grid-template-columns: 1fr;
          }
          .filters-sidebar {
            position: relative;
            top: 0;
          }
        }
      `}</style>
    </>
  );
};

export default Explore;
