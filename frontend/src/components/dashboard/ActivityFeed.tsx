import { Eye, FileText, Calendar, CheckCircle2 } from 'lucide-react';

export function ActivityFeed() {
  const activities = [
    { 
      type: 'view', 
      icon: Eye, 
      title: 'Profile viewed by Google',
      time: '2 hours ago',
      status: 'new'
    },
    { 
      type: 'application', 
      icon: FileText, 
      title: 'Application sent to Stripe',
      time: '5 hours ago',
      status: 'sent'
    },
    { 
      type: 'interview', 
      icon: Calendar, 
      title: 'Interview scheduled with Vercel',
      time: '1 day ago',
      status: 'scheduled'
    },
    { 
      type: 'complete', 
      icon: CheckCircle2, 
      title: 'Profile assessment completed',
      time: '2 days ago',
      status: 'complete'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-[#D7F75B]';
      case 'sent': return 'bg-[#A8C3A0]';
      case 'scheduled': return 'bg-[#D7F75B]/60';
      default: return 'bg-[#9CA3AF]';
    }
  };

  return (
    <div className="bg-white rounded-[24px] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0F1115] tracking-tight">Recent Activity</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Your latest job search updates</p>
        </div>
        <button className="text-[13px] font-medium text-[#0F1115] hover:text-[#D7F75B] transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={index}
            className="flex items-start gap-4 p-4 bg-[#F4F6F3] rounded-2xl hover:bg-gradient-to-br hover:from-[#F4F6F3] hover:to-white transition-all duration-200 group"
          >
            <div className={`w-10 h-10 ${getStatusColor(activity.status)} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <activity.icon className="w-5 h-5 text-[#0F1115]" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-medium text-[#0F1115] mb-1">
                {activity.title}
              </div>
              <div className="text-[12px] text-[#9CA3AF]">{activity.time}</div>
            </div>
            {activity.status === 'new' && (
              <div className="w-2 h-2 bg-[#D7F75B] rounded-full animate-pulse flex-shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>

      {/* Automation Status */}
      <div className="mt-6 p-4 bg-gradient-to-br from-[#0F1115] to-[#1a1d24] rounded-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-[#D7F75B] rounded-full animate-pulse" />
            <span className="text-[13px] font-medium text-white">Auto-Apply Active</span>
          </div>
          <button className="px-3 py-1.5 bg-white/10 text-white rounded-lg text-[12px] font-medium hover:bg-white/20 transition-all">
            Configure
          </button>
        </div>
      </div>
    </div>
  );
}
