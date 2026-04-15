import { TrendingUp, Zap, Target } from 'lucide-react';

export function MatchOverview() {
  const stats = [
    { label: 'Active Matches', value: '127', change: '+12%', icon: Target, color: '#D7F75B' },
    { label: 'Applications Sent', value: '43', change: '+8%', icon: Zap, color: '#A8C3A0' },
    { label: 'Interview Rate', value: '68%', change: '+15%', icon: TrendingUp, color: '#D7F75B' },
  ];

  return (
    <div className="bg-white rounded-[24px] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0F1115] tracking-tight">AI Match Overview</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Real-time job matching insights</p>
        </div>
        <button className="px-4 py-2 bg-[#F4F6F3] text-[#0F1115] rounded-xl text-[13px] font-medium hover:bg-[#D7F75B] hover:text-[#0F1115] transition-all">
          View All
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="relative">
            <div className="absolute top-0 right-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F4F6F3] to-white flex items-center justify-center">
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} strokeWidth={2} />
            </div>
            <div className="pt-2">
              <div className="text-[36px] font-bold text-[#0F1115] tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="text-[13px] text-[#9CA3AF] mb-2">{stat.label}</div>
              <div className="inline-flex items-center gap-1 px-2 py-1 bg-[#D7F75B]/10 rounded-lg">
                <TrendingUp className="w-3 h-3 text-[#D7F75B]" />
                <span className="text-[12px] font-medium text-[#0F1115]">{stat.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Match Score */}
      <div className="mt-8 p-6 bg-gradient-to-br from-[#F4F6F3] to-white rounded-2xl border border-[#D7F75B]/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[13px] text-[#9CA3AF] mb-1">Overall AI Match Score</div>
            <div className="text-[32px] font-bold text-[#0F1115]">92%</div>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-[#D7F75B] flex items-center justify-center animate-pulse">
            <Zap className="w-8 h-8 text-[#0F1115]" strokeWidth={2.5} fill="#0F1115" />
          </div>
        </div>
        <div className="relative h-3 bg-white rounded-full overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#A8C3A0] to-[#D7F75B] rounded-full transition-all duration-500"
            style={{ width: '92%' }}
          />
        </div>
        <p className="text-[12px] text-[#9CA3AF] mt-3">
          You're in the top 8% of candidates for Senior Product Designer roles
        </p>
      </div>
    </div>
  );
}
