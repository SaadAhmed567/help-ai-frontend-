import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { suggestSkillsFromInterests } from '../utils/aiEngine';

const Onboarding = () => {
  const { user, updateContextUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [location, setLocation] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [interests, setInterests] = useState([]);
  const [skills, setSkills] = useState([]);
  const [suggestions, setSuggestions] = useState({ canHelp: [], needHelp: [] });

  const handleInterestAdd = () => {
    if (interestInput.trim()) {
      const newInterests = [...interests, interestInput.trim()];
      setInterests(newInterests);
      
      const aiSugg = suggestSkillsFromInterests(newInterests.join(', '));
      setSuggestions(aiSugg);
      
      setInterestInput('');
    }
  };

  const handleApplySkill = (skill) => {
    if (!skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/onboard', {
        location,
        skills,
        interests
      });
      updateContextUser(res.data);
      navigate('/dashboard');
    } catch (error) {
      alert('Error saving profile data');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '4rem' }}>
        <div className="onboarding-grid">
          <div className="card">
            <h2>Complete Profile</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="label">Name</label>
                <input type="text" className="input-field" value={user?.name || ''} disabled />
              </div>
              <div className="form-group">
                <label className="label">Location</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Remote, City"
                />
              </div>
              <div className="form-group">
                <label className="label">Interests (Add separated)</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={interestInput}
                    onChange={(e) => setInterestInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleInterestAdd())}
                    placeholder="e.g. React, Design"
                  />
                  <button type="button" className="btn-secondary" onClick={handleInterestAdd}>Add</button>
                </div>
                <div className="tags-display" style={{ marginTop: '0.5rem' }}>
                  {interests.map(i => <span key={i} className="tag-pill default">{i}</span>)}
                </div>
              </div>
              <div className="form-group">
                <label className="label">Selected Skills</label>
                <div className="tags-display">
                  {skills.length > 0 ? skills.map(s => <span key={s} className="tag-pill category">{s}</span>) : 'None'}
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">Complete Onboarding</button>
            </form>
          </div>

          <div className="ai-suggestions-panel">
            <h3>✨ AI Skill Suggestions</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
              Based on your interests, here is what our engine thinks.
            </p>
            
            <div className="sugg-group">
              <label className="label">You can help with:</label>
              <div className="tags-display">
                {suggestions.canHelp.length > 0 ? (
                  suggestions.canHelp.map(s => (
                    <button type="button" key={s} onClick={() => handleApplySkill(s)} className="tag-pill category clickable">{s} +</button>
                  ))
                ) : <span className="text-muted">Type interests to see suggestions</span>}
              </div>
            </div>

            <div className="sugg-group" style={{ marginTop: '1.5rem' }}>
              <label className="label">You may need help with:</label>
              <div className="tags-display">
                {suggestions.needHelp.length > 0 ? (
                  suggestions.needHelp.map(s => (
                    <span key={s} className="tag-pill default">{s}</span>
                  ))
                ) : <span className="text-muted">Waiting for interests</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .onboarding-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .ai-suggestions-panel {
          background-color: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem;
          border-top: 4px solid var(--accent);
        }
        .clickable {
          cursor: pointer;
        }
        .clickable:hover {
          opacity: 0.8;
          background-color: var(--accent);
          color: white;
        }
        @media (max-width: 768px) {
          .onboarding-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Onboarding;
