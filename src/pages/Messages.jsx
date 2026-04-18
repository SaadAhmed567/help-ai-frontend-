import { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import api from '../services/api';

const Messages = () => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [msgsRes, usersRes] = await Promise.all([
          api.get('/messages'),
          api.get('/users/leaderboard') // Using leaderboard to get all users easily
        ]);
        setMessages(msgsRes.data);
        setUsers(usersRes.data.filter(u => u._id !== user._id && u.id !== user.id));
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!selectedUser || !newMessage.trim()) return;

    try {
      const res = await api.post('/messages', {
        to: selectedUser,
        body: newMessage
      });
      // Append the actual populated structure manually since the backend returns unpopulated
      setMessages([...messages, { 
        ...res.data, 
        from: { _id: user._id || user.id, name: user.name },
        to: users.find(u => u._id === selectedUser || u.id === selectedUser)
      }]);
      setNewMessage('');
    } catch (error) {
      alert('Failed to send message');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <HeroBanner 
          title="Direct Feedback & Support" 
          subtitle="Keep support moving through direct communication."
          variant="light"
        />

        <div className="messages-layout">
          <div className="card message-stream">
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              Conversation Stream
            </h3>
            
            <div className="msgs-container">
              {messages.length === 0 ? (
                <p className="text-muted text-center" style={{ padding: '2rem' }}>No messages yet.</p>
              ) : (
                messages.map(msg => {
                  const isMine = (msg.from._id || msg.from.id) === (user._id || user.id);
                  return (
                    <div key={msg._id} className={`msg-bubble ${isMine ? 'mine' : 'theirs'}`}>
                      <div className="msg-meta">
                        <span className="msg-sender">{isMine ? 'You' : msg.from.name}</span>
                        <span className="msg-time">{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className="msg-body">{msg.body}</div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="card compose-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Send Message</h3>
            <form onSubmit={handleSend}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="label">To</label>
                <select 
                  className="input-field" 
                  value={selectedUser} 
                  onChange={e => setSelectedUser(e.target.value)}
                  required
                >
                  <option value="" disabled>Select community member</option>
                  {users.map(u => (
                    <option key={u._id} value={u._id}>{u.name} — {u.role}</option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="label">Message</label>
                <textarea 
                  className="input-field" 
                  rows="4"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder="Ask a question or offer specific help..."
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .messages-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          height: 500px;
        }
        .message-stream {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .msgs-container {
          flex-grow: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-right: 0.5rem;
        }
        .msgs-container::-webkit-scrollbar {
          width: 6px;
        }
        .msgs-container::-webkit-scrollbar-thumb {
          background-color: var(--border);
          border-radius: 10px;
        }
        .msg-bubble {
          max-width: 80%;
          padding: 1rem;
          border-radius: 12px;
        }
        .msg-bubble.mine {
          align-self: flex-end;
          background-color: var(--accent);
          color: white;
          border-bottom-right-radius: 2px;
        }
        .msg-bubble.theirs {
          align-self: flex-start;
          background-color: var(--tag-bg);
          color: var(--text-primary);
          border-bottom-left-radius: 2px;
        }
        .msg-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
          font-size: 0.75rem;
          opacity: 0.8;
        }
        .msg-sender {
          font-weight: 600;
        }
        .compose-card {
          align-self: start;
        }
        @media (max-width: 768px) {
          .messages-layout {
            grid-template-columns: 1fr;
            height: auto;
          }
          .message-stream {
            height: 400px;
          }
        }
      `}</style>
    </>
  );
};

export default Messages;
