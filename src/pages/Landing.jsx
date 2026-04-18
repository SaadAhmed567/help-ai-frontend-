import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import RequestCard from '../components/RequestCard';
import api from '../services/api';

const Landing = () => {
  const [stats, setStats] = useState({ members: 0, requests: 0, solved: 0 });
  const [recentRequests, setRecentRequests] = useState([]);

  useEffect(() => {
    const fetchLandingData = async () => {
      try {
        const [usersRes, reqsRes, solvedRes, recentRes] = await Promise.all([
          api.get('/users/leaderboard'),
          api.get('/requests'),
          api.get('/requests?status=Solved'),
          api.get('/requests?limit=3')
        ]);
        
        setStats({
          members: usersRes.data.length,
          requests: reqsRes.data.length,
          solved: solvedRes.data.length
        });
        setRecentRequests(recentRes.data);
      } catch (error) {
        console.error("Error fetching landing data", error);
      }
    };
    fetchLandingData();
  }, []);

  return (
    <>
      <Navbar />
      <main className="landing-page container">
        
        <section className="hero-section">
          <div className="hero-left">
            <span className="hero-label">SMIT GRAND CODING NIGHT 2026</span>
            <h1 className="hero-title">Find help faster. Become help that matters.</h1>
            <p className="hero-subtitle">
              HelpHub AI is a community-powered support network connecting students, mentors, creators, and builders.
            </p>
            <div className="hero-cta">
              <Link to="/explore" className="btn-primary">Explore Requests</Link>
              <Link to="/login" className="btn-secondary">Post a Request</Link>
            </div>
            
            <div className="stats-row">
              <StatCard label="Members" value={stats.members} />
              <StatCard label="Total Requests" value={stats.requests} />
              <StatCard label="Solved" value={stats.solved} />
            </div>
          </div>
          
          <div className="hero-right">
            <div className="dark-card">
              <h2>More than a form.<br/>More like an ecosystem.</h2>
              <ul className="features-list">
                <li>
                  <div className="f-icon">🧠</div>
                  <div>
                    <h4>AI Request Intelligence</h4>
                    <p>Categorizes and matches requests instantly.</p>
                  </div>
                </li>
                <li>
                  <div className="f-icon">🌐</div>
                  <div>
                    <h4>Community Trust Graph</h4>
                    <p>Reputation built on actual contributions.</p>
                  </div>
                </li>
                <li>
                  <div className="f-icon">🏆</div>
                  <div>
                    <h4>100% Trust Stat</h4>
                    <p>Earn badges and top the leaderboard.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="core-flow">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <div className="flow-grid">
            <div className="card text-center">
              <h3>1. Ask</h3>
              <p>Post what you need help with. AI instantly tags it and suggests urgency.</p>
            </div>
            <div className="card text-center">
              <h3>2. Discover</h3>
              <p>Helpers browse categorized requests and offer support with one click.</p>
            </div>
            <div className="card text-center">
              <h3>3. Track</h3>
              <p>Resolve the request, earn trust points, and build your mentor graph.</p>
            </div>
          </div>
        </section>

        <section className="featured-requests">
          <div className="section-head">
            <h2>Recent Requests</h2>
            <Link to="/explore" className="btn-secondary">View all</Link>
          </div>
          <div className="requests-grid">
            {recentRequests.map(req => (
              <RequestCard key={req._id} request={req} />
            ))}
          </div>
        </section>

      </main>

      <style>{`
        .landing-page {
          padding-top: 4rem;
          padding-bottom: 4rem;
        }
        .hero-section {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 6rem;
        }
        .hero-label {
          color: var(--accent);
          font-weight: 700;
          font-size: 0.875rem;
          letter-spacing: 1px;
          display: inline-block;
          margin-bottom: 1rem;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 90%;
        }
        .hero-cta {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        .stats-row {
          display: flex;
          gap: 2rem;
        }
        .dark-card {
          background-color: var(--hero-dark);
          color: white;
          padding: 3rem;
          border-radius: 20px;
          height: 100%;
        }
        .dark-card h2 {
          font-size: 2rem;
          margin-bottom: 2rem;
          line-height: 1.2;
        }
        .features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .features-list li {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .f-icon {
          font-size: 1.5rem;
          background-color: rgba(255,255,255,0.1);
          padding: 0.5rem;
          border-radius: 8px;
        }
        .features-list h4 {
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
        }
        .features-list p {
          color: #A0AAB2;
          font-size: 0.875rem;
        }
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .section-head h2 {
          font-size: 2rem;
        }
        .flow-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 6rem;
        }
        .text-center {
          text-align: center;
        }
        .text-center h3 {
          margin-bottom: 1rem;
          color: var(--accent);
        }
        .requests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }
          @media (max-width: 992px) {
          .hero-section {
            grid-template-columns: 1fr;
          }
          .flow-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .stats-row {
            flex-direction: column;
            gap: 1rem;
          }
          .hero-cta {
            flex-direction: column;
          }
          .dark-card {
            padding: 1.5rem;
          }
          .dark-card h2 {
            font-size: 1.5rem;
          }
          .section-head {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default Landing;
