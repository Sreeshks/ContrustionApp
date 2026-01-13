import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) return <div className="flex-center" style={{ height: '100vh' }}>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    return (
        <>
            <Navbar />
            <main className="container">
                <Outlet />
            </main>
        </>
    );
}
