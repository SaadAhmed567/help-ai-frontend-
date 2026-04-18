import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import api from '../services/api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (error) {
      console.error(error);
    }
  };

  const markAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error(error);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'Match': return '🤝';
      case 'Request': return '📝';
      case 'Reputation': return '⭐️';
      case 'Insight': return '✨';
      default: return '🔔';
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title="Stay updated on requests and trust signals." 
          variant="light"
        />

        <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Notifications</h2>
            {notifications.some(n => !n.read) && (
              <button className="btn-secondary" onClick={markAllRead} style={{ padding: '0.4rem 0.75rem', fontSize: '0.875rem' }}>
                Mark All as Read
              </button>
            )}
          </div>

          {loading ? <p>Loading...</p> : (
            <div className="notif-list">
              {notifications.length === 0 ? <p className="text-muted">You have no notifications yet.</p> : (
                notifications.map(notif => (
                  <div 
                    key={notif._id} 
                    className={`notif-item ${notif.read ? 'read' : 'unread'}`}
                    onClick={() => !notif.read && handleMarkPaid(notif._id)}
                  >
                    <div className="notif-icon">{getIcon(notif.type)}</div>
                    <div className="notif-content">
                      <div className="notif-title">{notif.title}</div>
                      <div className="notif-meta">
                        {notif.type} • {new Date(notif.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    {!notif.read && <div className="unread-dot"></div>}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .notif-list {
          display: flex;
          flex-direction: column;
        }
        .notif-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          border-bottom: 1px solid var(--border);
          cursor: pointer;
          transition: background-color 0.2s;
        }
        .notif-item:hover {
          background-color: var(--tag-bg);
        }
        .notif-item:last-child {
          border-bottom: none;
        }
        .notif-item.unread {
          background-color: rgba(30, 140, 122, 0.05);
        }
        .notif-icon {
          font-size: 1.5rem;
          background-color: white;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .notif-content {
          flex-grow: 1;
        }
        .notif-title {
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }
        .notif-meta {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        .unread-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--accent);
        }
      `}</style>
    </>
  );
};

export default Notifications;
