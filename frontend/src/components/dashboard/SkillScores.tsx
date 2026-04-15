import { Code, Palette, Users, TrendingUp } from 'lucide-react';

export function SkillScores() {
  const skills = [
    { name: 'UI/UX Design', score: 95, icon: Palette },
    { name: 'Product Strategy', score: 88, icon: TrendingUp },
    { name: 'Design Systems', score: 92, icon: Code },
    { name: 'Team Leadership', score: 85, icon: Users },
  ];

  return (
    <div className="bg-white rounded-[24px] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[24px] font-semibold text-[#0F1115] tracking-tight">Skill Match Scores</h2>
          <p className="text-[13px] text-[#9CA3AF] mt-1">AI-analyzed competency ratings</p>
        </div>
      </div>

      <div className="space-y-5">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F4F6F3] rounded-xl flex items-center justify-center">
                  <skill.icon className="w-5 h-5 text-[#0F1115]" strokeWidth={2} />
                </div>
                <span className="text-[14px] font-medium text-[#0F1115]">{skill.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-[20px] font-bold text-[#0F1115]">{skill.score}</div>
                <div className="text-[13px] text-[#9CA3AF]">/100</div>
              </div>
            </div>
            <div className="relative h-3 bg-[#F4F6F3] rounded-full overflow-hidden">
              <div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#A8C3A0] to-[#D7F75B] rounded-full transition-all duration-500"
                style={{ width: `${skill.score}%` }}
              />
              {skill.score >= 90 && (
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg"
                  style={{ left: `${skill.score - 2}%` }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div className="mt-6 p-4 bg-gradient-to-br from-[#D7F75B]/10 to-[#A8C3A0]/10 rounded-2xl border border-[#D7F75B]/30">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-[#D7F75B] rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-4 h-4 text-[#0F1115]" strokeWidth={2.5} />
          </div>
          <div>
            <div className="text-[13px] font-medium text-[#0F1115] mb-1">Skill Boost Recommended</div>
            <p className="text-[12px] text-[#9CA3AF]">
              Complete 2 courses in Team Leadership to increase match rate by 12%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
