import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import TagPill from '../components/TagPill';
import api from '../services/api';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/users/leaderboard');
        setUsers(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title="Community Leaderboard" 
          subtitle="Recognize the people who keep the community moving."
          variant="light"
        />

        <div className="leaderboard-layout">
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Top Contributors</h3>
            {loading ? <p>Loading...</p> : (
              <div className="rankings-list">
                {users.map((u, i) => (
                  <div key={u._id} className="ranking-row">
                    <div className="rank-num">#{i + 1}</div>
                    <div className="profile-row" style={{ flexGrow: 1 }}>
                      <div className="profile-avatar sm" style={{ backgroundColor: i < 3 ? 'var(--accent)' : 'var(--hero-dark)' }}>
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{u.name}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Reputation: {u.trustScore} • {u.contributions} Contributions</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card side-card" style={{ alignSelf: 'start' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Badge System</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              {users.slice(0, 5).map(u => (
                <div key={u._id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                    <span style={{ fontWeight: 500 }}>{u.name}</span>
                    <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{u.trustScore}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${u.trustScore}%` }}></div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    {u.badges && u.badges.map(b => (
                      <TagPill key={b} label={b} variant="category" />
                    ))}
                    {(!u.badges || u.badges.length === 0) && <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>No badges yet</span>}
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      <style>{`
        .leaderboard-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        .rankings-list {
          display: flex;
          flex-direction: column;
        }
        .ranking-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--border);
        }
        .ranking-row:last-child {
          border-bottom: none;
        }
        .rank-num {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-secondary);
          width: 40px;
          text-align: center;
        }
        .ranking-row:nth-child(1) .rank-num { color: #D4AF37; } /* Gold */
        .ranking-row:nth-child(2) .rank-num { color: #C0C0C0; } /* Silver */
        .ranking-row:nth-child(3) .rank-num { color: #CD7F32; } /* Bronze */
        
        .progress-bar-bg {
          height: 8px;
          background-color: var(--border);
          border-radius: 4px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #D4AF37, var(--accent));
          border-radius: 4px;
        }
        
        @media (max-width: 768px) {
          .leaderboard-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Leaderboard;
