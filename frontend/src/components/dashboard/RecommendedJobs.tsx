import { MapPin, DollarSign, Clock, Sparkles, Bookmark } from 'lucide-react';

export function RecommendedJobs() {
  const jobs = [
    {
      company: 'Stripe',
      logo: '💳',
      position: 'Senior Product Designer',
      location: 'San Francisco, CA',
      salary: '$160k - $220k',
      posted: '2d ago',
      match: 96,
      type: 'Full-time'
    },
    {
      company: 'Vercel',
      logo: '▲',
      position: 'Design Systems Lead',
      location: 'Remote',
      salary: '$150k - $200k',
      posted: '3d ago',
      match: 94,
      type: 'Full-time'
    },
    {
      company: 'Linear',
      logo: '📐',
      position: 'Product Designer',
      location: 'Remote',
      salary: '$140k - $190k',
      posted: '5d ago',
      match: 91,
      type: 'Full-time'
    },
  ];

  return (
    <div className="bg-white rounded-[24px] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0F1115] tracking-tight">AI Recommended Jobs</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">Top matches based on your profile</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#F4F6F3] text-[#0F1115] rounded-xl text-[13px] font-medium hover:bg-[#D7F75B] hover:text-[#0F1115] transition-all">
          <Sparkles className="w-4 h-4" />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {jobs.map((job, index) => (
          <div 
            key={index}
            className="p-6 bg-gradient-to-br from-[#F4F6F3] to-white rounded-2xl border border-white hover:shadow-[0_12px_24px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                  {job.logo}
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#0F1115]">{job.company}</h3>
                  <p className="text-[12px] text-[#9CA3AF]">{job.type}</p>
                </div>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white rounded-xl">
                <Bookmark className="w-4 h-4 text-[#9CA3AF]" />
              </button>
            </div>

            {/* Position */}
            <h4 className="text-[15px] font-semibold text-[#0F1115] mb-4">{job.position}</h4>

            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-[12px] text-[#9CA3AF]">
                <MapPin className="w-3.5 h-3.5" />
                {job.location}
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#9CA3AF]">
                <DollarSign className="w-3.5 h-3.5" />
                {job.salary}
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#9CA3AF]">
                <Clock className="w-3.5 h-3.5" />
                Posted {job.posted}
              </div>
            </div>

            {/* Match Score */}
            <div className="mb-4 p-3 bg-gradient-to-r from-[#D7F75B]/20 to-[#A8C3A0]/20 rounded-xl border border-[#D7F75B]/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] text-[#0F1115] font-medium">AI Match Score</span>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#D7F75B]" />
                  <span className="text-[16px] font-bold text-[#0F1115]">{job.match}%</span>
                </div>
              </div>
              <div className="relative h-2 bg-white rounded-full overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#A8C3A0] to-[#D7F75B] rounded-full"
                  style={{ width: `${job.match}%` }}
                />
              </div>
            </div>

            {/* CTA */}
            <button className="w-full py-3 bg-[#0F1115] text-white rounded-xl text-[13px] font-medium hover:bg-[#1a1d24] hover:shadow-lg hover:scale-[1.02] transition-all duration-200">
              Quick Apply
            </button>
          </div>
        ))}
      </div>

      {/* View More */}
      <div className="text-center mt-6">
        <button className="px-6 py-3 bg-[#F4F6F3] text-[#0F1115] rounded-xl text-[14px] font-medium hover:bg-[#D7F75B] hover:text-[#0F1115] transition-all">
          View 124 More Matches
        </button>
      </div>
    </div>
  );
}
