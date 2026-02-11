import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import ProjectsManager from './ProjectsManager';
import TeamManager from './TeamManager';
import FAQManager from './FAQManager';
import GalleryManager from './GalleryManager';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [activeSection, setActiveSection] = useState('projects');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const sections = [
        { id: 'projects', label: 'Projects', icon: '📋' },
        { id: 'team', label: 'Team Members', icon: '👥' },
        { id: 'gallery', label: 'Image Gallery', icon: '🖼️' },
        { id: 'faqs', label: 'FAQs', icon: '❓' },
    ];

    const renderContent = () => {
        switch (activeSection) {
            case 'projects': return <ProjectsManager />;
            case 'team': return <TeamManager />;
            case 'gallery': return <GalleryManager />;
            case 'faqs': return <FAQManager />;
            default: return <ProjectsManager />;
        }
    };

    return (
        <div className="admin-dashboard">
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2>VDM Infra</h2>
                    <span className="sidebar-badge">Admin</span>
                </div>

                <nav className="sidebar-nav">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            className={`sidebar-link ${activeSection === section.id ? 'active' : ''}`}
                            onClick={() => {
                                setActiveSection(section.id);
                                setSidebarOpen(false);
                            }}
                        >
                            <span className="sidebar-icon">{section.icon}</span>
                            {section.label}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button
                        className="sidebar-link"
                        onClick={() => navigate('/')}
                    >
                        <span className="sidebar-icon">🌐</span>
                        View Website
                    </button>
                    <button className="sidebar-link logout-btn" onClick={handleLogout}>
                        <span className="sidebar-icon">🚪</span>
                        Logout
                    </button>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        ☰
                    </button>
                    <h1>{sections.find((s) => s.id === activeSection)?.label}</h1>
                </header>

                <div className="admin-content">
                    {renderContent()}
                </div>
            </main>

            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
