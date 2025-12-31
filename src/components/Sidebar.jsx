import React from 'react';
import { LayoutList, History, FileText } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer rounded-r-full mr-4 ${active
                ? 'text-black bg-gray-100 border-l-4 border-black'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
        >
            <Icon size={18} className={active ? 'text-black' : 'text-gray-400'} />
            <span>{label}</span>
        </div>
    );
};

const SidebarSection = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="px-4 mb-2 text-xs font-medium text-gray-400 uppercase tracking-wider">
            {title}
        </h3>
        <div className="flex flex-col gap-1">
            {children}
        </div>
    </div>
);

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="w-[260px] h-screen fixed left-0 top-0 bg-white border-r border-gray-100 flex flex-col py-6">
            <SidebarSection title="Monitor">
                <div className="relative">
                    <SidebarItem
                        icon={LayoutList}
                        label="Main"
                        active={location.pathname === '/'}
                        onClick={() => navigate('/')}
                    />
                    <SidebarItem
                        icon={History}
                        label="History"
                        active={location.pathname === '/history'}
                        onClick={() => navigate('/history')}
                    />
                </div>
            </SidebarSection>

            <SidebarSection title="Info">
                <SidebarItem
                    icon={FileText}
                    label="Logs"
                    active={location.pathname === '/logs'}
                    onClick={() => navigate('/logs')}
                />
            </SidebarSection>
        </div>
    );
};

export default Sidebar;
