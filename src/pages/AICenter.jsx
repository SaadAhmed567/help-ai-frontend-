import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import RequestCard from '../components/RequestCard';
import StatCard from '../components/StatCard';
import api from '../services/api';

const AICenter = () => {
  const [stats, setStats] = useState({ trendPulse: '', urgencyWatch: 0, mentorPool: 0 });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, allReqRes, highUrgencyRes] = await Promise.all([
          api.get('/users/leaderboard'),
          api.get('/requests?status=Open'),
          api.get('/requests?urgency=High&status=Open')
        ]);

        const openReqs = allReqRes.data;
        const categoryCounts = {};
        openReqs.forEach(r => {
          categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
        });
        const topCategory = Object.keys(categoryCounts).sort((a,b) => categoryCounts[b] - categoryCounts[a])[0] || 'None';

        const mentors = usersRes.data.filter(u => u.role === 'Can Help' || u.role === 'Both').length;

        setStats({
          trendPulse: topCategory,
          urgencyWatch: highUrgencyRes.data.length,
          mentorPool: mentors
        });

        setRecommendations(highUrgencyRes.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title="See what the platform intelligence is noticing." 
          variant="dark"
        />

        <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          <StatCard label="Trend Pulse" value={stats.trendPulse} description="Most common open request category." />
          <StatCard label="Urgency Watch" value={stats.urgencyWatch} description="High urgency open requests." />
          <StatCard label="Mentor Pool" value={stats.mentorPool} description="Active members who can help." />
        </div>

        <div className="recommendations-section">
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem' }}>🎯</span> 
            Requests Needing Attention
          </h2>
          
          {loading ? <p>Loading...</p> : (
            <div className="recs-grid">
              {recommendations.length > 0 ? (
                recommendations.map(req => (
                  <div key={req._id} className="card rec-card">
                    <div className="rec-ai-summary">
                      <strong style={{ color: 'var(--accent)', fontSize: '0.875rem' }}>AI Match:</strong>
                      <p style={{ marginTop: '0.25rem', fontWeight: 500 }}>{req.aiSummary || 'High urgency request.'}</p>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                      <RequestCard request={req} />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No high urgency requests at the moment. Great job community!</p>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .recs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 2rem;
        }
        .rec-card {
          background-color: #FAFAFA;
        }
        .rec-ai-summary {
          background-color: white;
          padding: 1rem;
          border-radius: 8px;
          border-left: 4px solid var(--accent);
          margin-bottom: 1rem;
        }
        @media (max-width: 992px) {
          .stats-row {
            grid-template-columns: 1fr;
          }
          .recs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default AICenter;
