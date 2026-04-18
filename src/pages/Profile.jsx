import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import TagPill from '../components/TagPill';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title={user.name} 
          subtitle={`${user.role} • ${user.location || 'Remote'}`}
          variant="dark"
        />

        <div className="profile-layout">
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Public Profile Details</h3>
            
            <div className="profile-stats">
              <div className="p-stat">
                <div className="p-stat-val">{user.trustScore}%</div>
                <div className="p-stat-label">Trust Score</div>
              </div>
              <div className="p-stat">
                <div className="p-stat-val">{user.contributions}</div>
                <div className="p-stat-label">Contributions</div>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Skills</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {user.skills && user.skills.length > 0 ? (
                  user.skills.map(s => <TagPill key={s} label={s} variant="category" />)
                ) : (
                  <span className="text-muted">No skills added</span>
                )}
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Badges</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {user.badges && user.badges.length > 0 ? (
                  user.badges.map(b => <TagPill key={b} label={b} variant="status-solved" />)
                ) : (
                  <span className="text-muted">No badges earned yet</span>
                )}
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Quick Actions</h3>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
              Currently, profile editing is limited to during Onboarding in this version.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .profile-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        .profile-stats {
          display: flex;
          gap: 3rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--border);
        }
        .p-stat-val {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
        }
        .p-stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          margin-top: 0.5rem;
        }
        @media (max-width: 768px) {
          .profile-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Profile;
