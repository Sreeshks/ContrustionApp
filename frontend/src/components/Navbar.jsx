import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogOut, HardHat } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{ backgroundColor: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
            <div className="container flex-between" style={{ padding: '1rem 2rem' }}>
                <Link to="/" className="flex-center gap-2" style={{ textDecoration: 'none', color: 'var(--text-main)', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    <HardHat size={28} color="var(--primary)" />
                    <span>ConstructPro</span>
                </Link>

                <div className="flex-center gap-4">
                    {user ? (
                        <>
                            <span className="text-muted">Hello, {user.full_name || user.username}</span>
                            <button onClick={handleLogout} className="btn btn-secondary flex-center gap-2" style={{ padding: '0.5rem 1rem' }}>
                                <LogOut size={16} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <div className="flex-center gap-2">
                            <Link to="/login" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Login</Link>
                            <Link to="/register" className="btn" style={{ textDecoration: 'none' }}>Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
