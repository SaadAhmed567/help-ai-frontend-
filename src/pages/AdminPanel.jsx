import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import TagPill from '../components/TagPill';

const AdminPanel = () => {
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalReqs: 0, solvedPct: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reqsRes, usersRes] = await Promise.all([
        api.get('/requests'),
        api.get('/users/leaderboard')
      ]);
      setRequests(reqsRes.data);
      
      const solved = reqsRes.data.filter(r => r.status === 'Solved').length;
      const pct = reqsRes.data.length ? Math.round((solved / reqsRes.data.length) * 100) : 0;
      
      setStats({
        totalUsers: usersRes.data.length,
        totalReqs: reqsRes.data.length,
        solvedPct: pct
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this request?')) {
      try {
        await api.delete(`/requests/${id}`);
        setRequests(requests.filter(r => r._id !== id));
      } catch (error) {
        alert('Failed to delete request.');
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Admin Dashboard</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="card">
            <h4 style={{ color: 'var(--text-secondary)' }}>Total Users</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{stats.totalUsers}</div>
          </div>
          <div className="card">
            <h4 style={{ color: 'var(--text-secondary)' }}>Total Requests</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{stats.totalReqs}</div>
          </div>
          <div className="card">
            <h4 style={{ color: 'var(--text-secondary)' }}>Solved %</h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent)' }}>{stats.solvedPct}%</div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>Manage Requests</h2>
          {loading ? <p>Loading...</p> : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Title</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Author</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Date</th>
                    <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(req => (
                    <tr key={req._id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{req.title}</td>
                      <td style={{ padding: '1rem' }}>{req.author?.name || 'Unknown'}</td>
                      <td style={{ padding: '1rem' }}>
                         <TagPill label={req.status} variant={req.status === 'Solved' ? 'status-solved' : 'default'} />
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        {new Date(req.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <button 
                          className="btn-secondary" 
                          style={{ padding: '0.25rem 0.75rem', borderColor: '#ef4444', color: '#ef4444' }}
                          onClick={() => handleDelete(req._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminPanel;
