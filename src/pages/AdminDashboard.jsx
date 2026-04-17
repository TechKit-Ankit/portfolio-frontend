import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProjectsTab from '../components/admin/ProjectsTab';
import ResumeTab from '../components/admin/ResumeTab';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [activeTab, setActiveTab] = useState('projects');

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-[#1b1a2e] text-[#FAFAFA] font-mono">
            <nav className="glass-morphic border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-[#c770f0] flex items-center justify-center rounded-sm purple-glow">
                            <span className="text-xl text-[#c770f0]">#</span>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-[#FAFAFA]">$ root@console:~</h1>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#c770f0] border border-[#c770f0] px-4 py-2 hover:bg-[#c770f0]/10 transition-all rounded-sm"
                    >
                        logout --terminate
                    </button>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex gap-10 mb-12 border-b border-white/10">
                    <button
                        onClick={() => setActiveTab('projects')}
                        className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all flex items-center gap-2 ${activeTab === 'projects'
                            ? 'border-b-2 border-[#c770f0] text-[#c770f0]'
                            : 'text-[#adb0bb] hover:text-[#FAFAFA]'
                            }`}
                    >
                        <span>[01]</span> project_registry.sys
                    </button>
                    <button
                        onClick={() => setActiveTab('resume')}
                        className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all flex items-center gap-2 ${activeTab === 'resume'
                            ? 'border-b-2 border-[#c770f0] text-[#c770f0]'
                            : 'text-[#adb0bb] hover:text-[#FAFAFA]'
                            }`}
                    >
                        <span>[02]</span> credential_asset.bin
                    </button>
                </div>

                <div className="glass-morphic border border-white/10 p-10 rounded-sm min-h-[60vh] relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                        <pre className="text-[8px]">
                            {`SYSTEM_STATUS: OK\nMEMORY: ARCHIVE_V3\nENCRYPTION: AES_256`}
                        </pre>
                    </div>
                    {activeTab === 'projects' && <ProjectsTab />}
                    {activeTab === 'resume' && <ResumeTab />}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
