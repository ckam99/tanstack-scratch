import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Route, 
  Calendar, 
  Mail, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { Link } from '@tanstack/react-router';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  badge?: number;
  active?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon: Icon, label, badge, active, onClick }: NavItemProps) => {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-200 group ${
        active 
          ? 'bg-black/90 text-white  shadow-blue-200' 
          : 'text-slate-900 hover:bg-slate-50'
      }`}
    >
      <div className="flex items-center gap-4">
        <Icon 
          size={22} 
          strokeWidth={active ? 2.5 : 1.5} 
          className={active ? 'text-white' : 'text-slate-900'} 
        />
        <span className={`text-lg font-normal ${active ? 'font-medium' : ''}`}>
          {label}
        </span>
      </div>
      
      {badge && !active && (
        <span className="bg-[#4F75FF] text-white text-xs font-bold px-2 py-0.5 rounded-md">
          {badge}
        </span>
      )}
    </Link>
  );
};

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const menuItems = [
    { id: 'Dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { id: 'Contacts', icon: Route, label: 'Contacts' },
    { id: 'About', icon: Calendar, label: 'About' },
    { id: 'Messages', icon: Mail, label: 'Messages', badge: 2 },
  ];

  return (
    <aside className="w-80 h-screen bg-white flex flex-col py-8 px-4 border-r border-slate-100">
      {/* Menu Principal */}
      <div className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            badge={item.badge}
            active={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>

      {/* Section Bas (Settings & Logout) */}
      <div className="mt-auto pt-6 space-y-2 border-t border-slate-50">
        <NavItem
          icon={Settings}
          label="Settings"
          active={activeTab === 'Settings'}
          onClick={() => setActiveTab('Settings')}
        />
        <button className="w-full flex items-center gap-4 px-6 py-4 text-slate-900 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all group">
          <LogOut size={22} strokeWidth={1.5} />
          <span className="text-lg">Log out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;