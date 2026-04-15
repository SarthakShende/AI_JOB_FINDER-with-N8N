import { LayoutDashboard, Briefcase, User, Settings, Bell, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'jobs', icon: Briefcase, label: 'Jobs' },
    { id: 'matches', icon: TrendingUp, label: 'Matches' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="fixed left-4 top-4 bottom-4 w-16 bg-white rounded-3xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex flex-col items-center py-6 z-50">
      {/* Logo */}
      <div className="w-10 h-10 bg-gradient-to-br from-[#0F1115] to-[#2a2d35] rounded-2xl flex items-center justify-center mb-8 shadow-sm">
        <Briefcase className="w-5 h-5 text-[#D7F75B]" strokeWidth={2.5} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2 w-full px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200
              ${activeTab === item.id 
                ? 'bg-[#0F1115] text-white shadow-lg' 
                : 'text-[#9CA3AF] hover:bg-[#F4F6F3] hover:text-[#0F1115]'
              }
            `}
            title={item.label}
          >
            {activeTab === item.id && (
              <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#D7F75B] rounded-r-full" />
            )}
            <item.icon className="w-5 h-5" strokeWidth={2} />
          </button>
        ))}
      </nav>
    </aside>
  );
}
