import { MapPin, Briefcase, Clock, CheckCircle2 } from 'lucide-react';

export function ProfileSnapshot() {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
      <h2 className="text-[20px] font-semibold text-[#0F1115] mb-6 tracking-tight">Profile Snapshot</h2>
      
      {/* Profile Card */}
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-[#D7F75B] to-[#A8C3A0] rounded-3xl flex items-center justify-center text-[#0F1115] font-bold text-[24px] mx-auto mb-4 shadow-lg">
          SM
        </div>
        <h3 className="text-[18px] font-semibold text-[#0F1115]">Sarah Mitchell</h3>
        <p className="text-[13px] text-[#9CA3AF] mt-1">Senior Product Designer</p>
      </div>

      {/* Quick Stats */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 p-3 bg-[#F4F6F3] rounded-xl">
          <MapPin className="w-4 h-4 text-[#9CA3AF]" />
          <span className="text-[13px] text-[#0F1115]">San Francisco, CA</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-[#F4F6F3] rounded-xl">
          <Briefcase className="w-4 h-4 text-[#9CA3AF]" />
          <span className="text-[13px] text-[#0F1115]">8+ years experience</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-[#F4F6F3] rounded-xl">
          <Clock className="w-4 h-4 text-[#9CA3AF]" />
          <span className="text-[13px] text-[#0F1115]">Open to remote</span>
        </div>
      </div>

      {/* Profile Completion */}
      <div className="p-4 bg-gradient-to-br from-[#F4F6F3] to-white rounded-2xl border border-[#D7F75B]/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[13px] text-[#9CA3AF]">Profile Strength</span>
          <span className="text-[14px] font-semibold text-[#0F1115]">85%</span>
        </div>
        <div className="relative h-2.5 bg-white rounded-full overflow-hidden mb-3">
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#A8C3A0] to-[#D7F75B] rounded-full"
            style={{ width: '85%' }}
          />
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#D7F75B] mt-0.5" />
          <p className="text-[12px] text-[#9CA3AF]">
            Add 2 more projects to reach 100% profile strength
          </p>
        </div>
      </div>

      {/* CTA */}
      <button className="w-full mt-6 py-3 bg-[#0F1115] text-white rounded-xl text-[14px] font-medium hover:bg-[#1a1d24] hover:shadow-lg transition-all">
        Edit Profile
      </button>
    </div>
  );
}
