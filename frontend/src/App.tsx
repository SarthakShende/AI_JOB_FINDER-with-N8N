import { Sidebar } from './components/dashboard/Sidebar';
import { TopHeader } from './components/dashboard/TopHeader';
import { MatchOverview } from './components/dashboard/MatchOverview';
import { SkillScores } from './components/dashboard/SkillScores';
import { RecommendedJobs } from './components/dashboard/RecommendedJobs';
import { ActivityFeed } from './components/dashboard/ActivityFeed';
import { ProfileSnapshot } from './components/dashboard/ProfileSnapshot';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F6F3] flex">
      <Sidebar />
      <div className="flex-1 ml-20">
        <TopHeader />
        <main className="p-8 max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <MatchOverview />
            </div>
            <div>
              <ProfileSnapshot />
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <SkillScores />
            <ActivityFeed />
          </div>

          <RecommendedJobs />
        </main>
      </div>
    </div>
  );
}
