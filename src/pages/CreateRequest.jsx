import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AISidebar from '../components/AISidebar';
import api from '../services/api';
import { detectCategory, detectUrgency, suggestTags, generateSummary } from '../utils/aiEngine';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tagsStr: '',
    category: '',
    urgency: ''
  });

  const [aiData, setAiData] = useState({
    category: '',
    urgency: '',
    tags: []
  });

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // AI Processing
    const textBlob = `${newFormData.title} ${newFormData.description}`;
    if (textBlob.trim().length > 5) {
      setAiData({
        category: detectCategory(textBlob),
        urgency: detectUrgency(textBlob),
        tags: suggestTags(textBlob)
      });
    }
  };

  const handleApplyAI = () => {
    setFormData(prev => ({
      ...prev,
      category: aiData.category || prev.category,
      urgency: aiData.urgency || prev.urgency,
      tagsStr: aiData.tags.join(', ') || prev.tagsStr
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const tagsArray = formData.tagsStr.split(',').map(t => t.trim()).filter(Boolean);
      const aiSummary = generateSummary(formData.category, formData.urgency, tagsArray);
      
      await api.post('/requests', {
        title: formData.title,
        description: formData.description,
        tags: tagsArray,
        category: formData.category,
        urgency: formData.urgency,
        aiSummary: aiSummary
      });

      navigate('/explore');
    } catch (error) {
      alert('Failed to publish request. ' + (error.response?.data?.message || ''));
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Create a Request</h1>
        
        <div className="create-layout">
          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="label">Title</label>
                <input 
                  type="text" 
                  name="title"
                  className="input-field" 
                  value={formData.title}
                  onChange={handleTextChange}
                  placeholder="e.g. Need help making my portfolio responsive"
                  required 
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="label">Description</label>
                <textarea 
                  name="description"
                  className="input-field" 
                  rows="6"
                  value={formData.description}
                  onChange={handleTextChange}
                  placeholder="Explain exactly what you need help with..."
                  required 
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="label">Category</label>
                  <select 
                    name="category"
                    className="input-field"
                    value={formData.category}
                    onChange={handleTextChange}
                    required
                  >
                    <option value="" disabled>Select Category</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Design">Design</option>
                    <option value="Career">Career</option>
                    <option value="Community">Community</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="label">Urgency</label>
                  <select 
                    name="urgency"
                    className="input-field"
                    value={formData.urgency}
                    onChange={handleTextChange}
                    required
                  >
                    <option value="" disabled>Select Urgency</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '2.5rem' }}>
                <label className="label">Tags (comma separated)</label>
                <input 
                  type="text" 
                  name="tagsStr"
                  className="input-field" 
                  value={formData.tagsStr}
                  onChange={handleTextChange}
                  placeholder="e.g. React, Design Review"
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 2 }}>Publish Request</button>
              </div>
            </form>
          </div>

          <div className="ai-col">
            <AISidebar 
              categoryStr={aiData.category}
              urgencyStr={aiData.urgency}
              tagsArr={aiData.tags}
              onApply={handleApplyAI}
            />
          </div>
        </div>
      </div>

      <style>{`
        .create-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        @media (max-width: 768px) {
          .create-layout {
            grid-template-columns: 1fr;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default CreateRequest;
