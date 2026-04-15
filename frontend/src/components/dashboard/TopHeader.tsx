import { Search, Plus, ChevronDown } from 'lucide-react';

export function TopHeader() {
  return (
    <header className="sticky top-0 bg-[#F4F6F3]/80 backdrop-blur-xl border-b border-white/50 z-40 px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[40px] font-semibold text-[#0F1115] tracking-tight leading-tight">
            AI Job Match Dashboard
          </h1>
          <p className="text-[14px] text-[#9CA3AF] mt-1">
            Welcome back, Sarah • Last updated 2 minutes ago
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search jobs, companies..."
              className="w-80 pl-12 pr-4 py-3 bg-white rounded-2xl border border-white/50 shadow-[0_4px_12px_rgba(0,0,0,0.04)] text-[14px] text-[#0F1115] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D7F75B]/50 transition-all"
            />
          </div>

          {/* CTA Button */}
          <button className="flex items-center gap-2 px-6 py-3 bg-[#0F1115] text-white rounded-2xl hover:bg-[#1a1d24] hover:shadow-lg hover:scale-[1.02] transition-all duration-200 text-[14px] font-medium">
            <Plus className="w-4 h-4" strokeWidth={2.5} />
            New Application
          </button>

          {/* Profile Menu */}
          <button className="flex items-center gap-3 px-4 py-3 bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-all">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D7F75B] to-[#A8C3A0] rounded-xl flex items-center justify-center text-[#0F1115] font-semibold text-[13px]">
              SM
            </div>
            <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
          </button>
        </div>
      </div>
    </header>
  );
}
