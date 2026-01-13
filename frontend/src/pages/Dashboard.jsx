import { useEffect, useState } from 'react';
import api from '../api';
import { Plus, Folder, Calendar, DollarSign } from 'lucide-react';
import CreateProject from '../components/CreateProject';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const [projects, setProjects] = useState([]);
    const [showCreate, setShowCreate] = useState(false);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects/');
            setProjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { fetchProjects(); }, []);

    const handleCreated = () => {
        setShowCreate(false);
        fetchProjects();
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <h1>My Projects</h1>
                <button onClick={() => setShowCreate(true)} className="btn flex-center gap-2">
                    <Plus size={20} /> New Project
                </button>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {projects.map(p => (
                    <Link key={p.id} to={`/projects/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="card" style={{ height: '100%', transition: 'transform 0.2s' }}>
                            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                <div className="flex-center gap-2">
                                    <Folder size={20} color="var(--primary)" />
                                    <h3 style={{ margin: 0 }}>{p.title}</h3>
                                </div>
                                <span style={{
                                    padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem',
                                    backgroundColor: p.status === 'completed' ? 'var(--success)' : '#f59e0b', color: 'black'
                                }}>
                                    {p.status}
                                </span>
                            </div>

                            <p className="text-muted text-sm" style={{ marginBottom: '1rem', height: '40px', overflow: 'hidden' }}>
                                {p.description || "No description provided."}
                            </p>

                            <div className="text-sm" style={{ display: 'grid', gap: '0.5rem' }}>
                                <div className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}>
                                    <Calendar size={16} className="text-muted" />
                                    <span>{p.start_date || 'N/A'} - {p.end_date || 'N/A'}</span>
                                </div>
                                <div className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}>
                                    <DollarSign size={16} className="text-muted" />
                                    <span>Budget: ${p.budget}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}

                {projects.length === 0 && (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                        No projects found. Create one to get started!
                    </div>
                )}
            </div>

            {showCreate && <CreateProject onClose={() => setShowCreate(false)} onCreated={handleCreated} />}
        </div>
    );
}
