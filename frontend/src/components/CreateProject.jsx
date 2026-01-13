import { useState } from 'react';
import api from '../api';
import { X } from 'lucide-react';

export default function CreateProject({ onClose, onCreated }) {
    const [formData, setFormData] = useState({
        title: '',
        client_name: '',
        description: '',
        budget: '',
        start_date: '',
        end_date: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/projects/', formData);
            onCreated();
        } catch (err) {
            alert('Failed to create project');
        }
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
            <div className="card" style={{ width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
                <div className="flex-between" style={{ marginBottom: '1rem' }}>
                    <h3>New Project</h3>
                    <button onClick={onClose} className="btn-secondary" style={{ padding: '0.25rem' }}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="grid">
                    <div>
                        <label>Project Title *</label>
                        <input name="title" required value={formData.title} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Client Name *</label>
                        <input name="client_name" required value={formData.client_name} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="3"></textarea>
                    </div>
                    <div>
                        <label>Budget</label>
                        <input type="number" name="budget" value={formData.budget} onChange={handleChange} />
                    </div>
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                        <div>
                            <label>Start Date</label>
                            <input type="date" name="start_date" value={formData.start_date} onChange={handleChange} />
                        </div>
                        <div>
                            <label>End Date</label>
                            <input type="date" name="end_date" value={formData.end_date} onChange={handleChange} />
                        </div>
                    </div>
                    <button type="submit" className="btn">Create Project</button>
                </form>
            </div>
        </div>
    );
}
