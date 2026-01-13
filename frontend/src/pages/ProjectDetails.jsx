import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { CheckSquare, Package, DollarSign, Calendar } from 'lucide-react';

export default function ProjectDetails() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [activeTab, setActiveTab] = useState('tasks');
    const [tasks, setTasks] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [expenses, setExpenses] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const pRes = await api.get(`/projects/${id}`);
                setProject(pRes.data);
                const tRes = await api.get(`/tasks/project/${id}`);
                setTasks(tRes.data);
                const mRes = await api.get(`/materials/project/${id}`);
                setMaterials(mRes.data);
                const eRes = await api.get(`/expenses/project/${id}`);
                setExpenses(eRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [id]);

    if (!project) return <div>Loading...</div>;

    return (
        <div>
            <div className="card" style={{ marginBottom: '2rem' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>{project.title}</h1>
                <p className="text-muted" style={{ marginBottom: '1rem' }}>Client: {project.client_name}</p>
                <p>{project.description}</p>
                <div className="flex-center gap-4" style={{ justifyContent: 'flex-start', marginTop: '1rem' }}>
                    <span className="flex-center gap-2"><Calendar size={16} /> {project.start_date || 'N/A'} to {project.end_date || 'N/A'}</span>
                    <span className="flex-center gap-2"><DollarSign size={16} /> Budget: ${project.budget}</span>
                </div>
            </div>

            <div>
                <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '1.5rem' }}>
                    {['tasks', 'materials', 'expenses'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '0.75rem 1.5rem',
                                backgroundColor: 'transparent',
                                color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : 'none',
                                fontWeight: activeTab === tab ? 'bold' : 'normal',
                                textTransform: 'capitalize'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'tasks' && (
                    <div className="grid">
                        <div className="flex-between">
                            <h3>Tasks</h3>
                            {/* Add Task Button Implementation Here */}
                        </div>
                        {tasks.map(t => (
                            <div key={t.id} className="card flex-between" style={{ padding: '1rem' }}>
                                <div>
                                    <h4>{t.title}</h4>
                                    <p className="text-muted text-sm">{t.description}</p>
                                </div>
                                <span style={{ padding: '0.25rem 0.5rem', background: '#334155', borderRadius: '4px', fontSize: '0.8rem' }}>{t.status}</span>
                            </div>
                        ))}
                        {tasks.length === 0 && <p className="text-muted">No tasks added yet.</p>}
                    </div>
                )}

                {activeTab === 'materials' && (
                    <div className="grid">
                        <h3>Materials</h3>
                        {materials.map(m => (
                            <div key={m.id} className="card flex-between" style={{ padding: '1rem' }}>
                                <div>
                                    <h4>{m.name}</h4>
                                    <p className="text-muted text-sm">{m.quantity} {m.unit}</p>
                                </div>
                                <span>${m.total_cost}</span>
                            </div>
                        ))}
                        {materials.length === 0 && <p className="text-muted">No materials recorded.</p>}
                    </div>
                )}

                {activeTab === 'expenses' && (
                    <div className="grid">
                        <h3>Expenses</h3>
                        {expenses.map(e => (
                            <div key={e.id} className="card flex-between" style={{ padding: '1rem' }}>
                                <div>
                                    <h4>{e.title}</h4>
                                    <p className="text-muted text-sm">{e.category} - {e.date}</p>
                                </div>
                                <span>${e.amount}</span>
                            </div>
                        ))}
                        {expenses.length === 0 && <p className="text-muted">No expenses recorded.</p>}
                    </div>
                )}
            </div>
        </div>
    );
}
