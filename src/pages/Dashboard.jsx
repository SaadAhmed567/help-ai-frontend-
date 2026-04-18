import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import RequestCard from '../components/RequestCard';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ members: 0, activeRequests: 0, solvedRequests: 0 });
  const [recentRequests, setRecentRequests] = useState([]);
  const [aiInsights, setAiInsights] = useState({ trend: '', urgencyWatch: 0, mentorPool: 0 });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [usersRes, allReqRes, solvedRes, recentRes] = await Promise.all([
          api.get('/users/leaderboard'),
          api.get('/requests?status=Open'),
          api.get('/requests?status=Solved'),
          api.get('/requests?limit=4')
        ]);

        setStats({
          members: usersRes.data.length,
          activeRequests: allReqRes.data.length,
          solvedRequests: solvedRes.data.length
        });
        setRecentRequests(recentRes.data);

        // Compute AI Insights Client-side
        const openReqs = allReqRes.data;
        
        // Trend Pulse
        const categoryCounts = {};
        openReqs.forEach(r => {
          categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
        });
        const topCategory = Object.keys(categoryCounts).sort((a,b) => categoryCounts[b] - categoryCounts[a])[0] || 'None';

        // Urgency Watch
        const highUrgency = openReqs.filter(r => r.urgency === 'High').length;

        // Mentor Pool
        const mentors = usersRes.data.filter(u => u.role === 'Can Help' || u.role === 'Both').length;

        setAiInsights({
          trend: topCategory,
          urgencyWatch: highUrgency,
          mentorPool: mentors
        });

      } catch (error) {
        console.error("Dashboard error", error);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <>
      <Navbar />
      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="section-head">
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome, {user?.name}</h1>
            <p className="text-muted">Here is what is happening in your network.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/explore" className="btn-secondary">Explore</Link>
            <Link to="/create-request" className="btn-primary">Create Request</Link>
          </div>
        </div>

        <div className="stats-grid">
          <StatCard label="Total Members" value={stats.members} />
          <StatCard label="Active Requests" value={stats.activeRequests} />
          <StatCard label="Solved" value={stats.solvedRequests} />
          <StatCard label="My Trust Score" value={user?.trustScore || 0} description="Out of 100" />
        </div>

        <div className="dashboard-content">
          <div className="main-col">
            <h2 style={{ marginBottom: '1.5rem' }}>Recent Requests</h2>
            <div className="requests-grid">
              {recentRequests.map(req => <RequestCard key={req._id} request={req} />)}
            </div>
            {recentRequests.length === 0 && <p>No recent requests found.</p>}
          </div>

          <div className="side-col">
            <div className="card ai-insights">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>✨</span>
                <h3>AI Insights</h3>
              </div>
              
              <div className="insight-item">
                <span className="insight-label">Trend Pulse</span>
                <span className="insight-value">{aiInsights.trend}</span>
                <p>Most common open request category.</p>
              </div>
              <div className="insight-item">
                <span className="insight-label">Urgency Watch</span>
                <span className="insight-value">{aiInsights.urgencyWatch}</span>
                <p>Total high urgency open requests.</p>
              </div>
              <div className="insight-item">
                <span className="insight-label">Mentor Pool</span>
                <span className="insight-value">{aiInsights.mentorPool}</span>
                <p>Users ready to help.</p>
              </div>
              
              <Link to="/ai-center" className="btn-secondary w-full" style={{ marginTop: '1rem' }}>
                Open AI Center
              </Link>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .dashboard-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        .requests-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .insight-item {
          margin-bottom: 1.5rem;
        }
        .insight-label {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .insight-value {
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
        }
        .insight-item p {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        @media (max-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dashboard-content {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .section-head {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .requests-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Dashboard;
