import { Trophy, Star, TrendingUp, Code, Award } from 'lucide-react';
import { FiArrowUpRight } from 'react-icons/fi';
import { useInView } from 'react-intersection-observer';
import { GitHubCalendar } from 'react-github-calendar';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';

import codeforcesLogo from '../assets/images/codeforces-logo.png';
import codechefLogo from '../assets/images/codechef-logo.jpeg';
import leetcodeLogo from '../assets/images/leetcode-logo.png';
import hackerrankLogo from '../assets/images/hackerrank-logo.jpeg';
import atcoderLogo from '../assets/images/atcode-logo.jpeg';
import lightojLogo from '../assets/images/lightoj-logo.jpeg';

const platforms = [
  {
    name: 'Codeforces', logo: codeforcesLogo, username: '@Rakib731',
    rating: 1294, status: 'Pupil', solved: 900, contests: 20,
    profile: 'https://codeforces.com/profile/Rakib731'
  },
  {
    name: 'CodeChef', logo: codechefLogo, username: '@rakib730',
    rating: 1707, status: '3★', solved: 64, contests: 5,
    profile: 'https://www.codechef.com/users/rakib730'
  },
  {
    name: 'LeetCode', logo: leetcodeLogo, username: '@rakib_uddin',
    rating: 1538, status: 'Top 20%', solved: 200, contests: 10,
    profile: 'https://leetcode.com/u/rakib730/'
  },
  {
    name: 'HackerRank', logo: hackerrankLogo, username: '@rakibuddinraki11',
    rating: 0, status: 'Problem Solver', solved: 50, contests: 0,
    profile: 'https://www.hackerrank.com/rakibuddinraki11'
  },
  {
    name: 'AtCoder', logo: atcoderLogo, username: '@rakib730',
    rating: 48, status: 'Gray', solved: 20, contests: 5,
    profile: 'https://atcoder.jp/users/rakib730'
  },
  {
    name: 'LightOJ', logo: lightojLogo, username: '@rakib_uddin',
    rating: 0, status: 'Intermediate', solved: 30, contests: 2,
    profile: 'https://lightoj.com/user/rakib730'
  },
];

const achievements = [
  { icon: Trophy, title: 'Codeforces Pupil', desc: 'Secured 1200+ rating in Codeforces', year: '2024' },
  { icon: Award, title: 'CodeChef 3-star Rating', desc: 'Achieved 3-star rating in CodeChef', year: '2024' },
  { icon: Star, title: 'LeetCode 1500+ Rating', desc: 'Secured 1500+ rating in LeetCode', year: '2024' },
];

const skillCategories = [
  {
    icon: Code, title: 'Algorithm Competency',
    skills: ['Dynamic Programming & Greedy Algorithms', 'Data Structure & Graph Theory', 'Number Theory & Combinatorics', 'Binary Search & Two Pointers', 'Segment Trees']
  },
  {
    icon: TrendingUp, title: 'Training Regimen',
    skills: ['Daily Solving: 3-5 problems', 'Weekly Contest Simulation', 'Deep-dive Analysis of Editorials', 'Speed & Time Optimization']
  }
];

const PlatformCard = ({ platform, index }: { platform: typeof platforms[0], index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="bg-black border border-white/10 p-6 flex flex-col h-full group hover:border-white/30 transition-colors">
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-10 border border-white/10 bg-white/5 p-1 flex-shrink-0">
            <img src={platform.logo} alt={platform.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
          </div>
          <div>
            <h3 className="text-white font-medium text-lg">{platform.name}</h3>
            <div className="text-zinc-500 font-mono text-xs">{platform.username}</div>
          </div>
        </div>

        <div className="flex-1 space-y-4 font-mono text-sm">
          <div className="flex justify-between border-b border-white/10 pb-2">
            <span className="text-zinc-500">Rating</span>
            <span className="text-white">{platform.rating || 'N/A'}</span>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-2">
            <span className="text-zinc-500">Status</span>
            <span className="text-white">{platform.status}</span>
          </div>
          <div className="flex justify-between border-b border-white/10 pb-2">
            <span className="text-zinc-500">Solved</span>
            <span className="text-white">{platform.solved}+</span>
          </div>
        </div>

        <a href={platform.profile} target="_blank" rel="noopener noreferrer" className="mt-8 text-xs font-mono text-zinc-400 group-hover:text-white transition-colors flex items-center gap-2 uppercase tracking-wider">
          View Profile <FiArrowUpRight />
        </a>
      </div>
    </div>
  );
};

const CompetitiveProgramming = () => {
  return (
    <section id="competitive-programming" className="py-24 bg-black border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <SectionHeading
          eyebrow="Competitive"
          title="Algorithmic practice"
          description="The engineering habit behind the research: consistent problem solving, measured against contest results rather than claimed skill levels."
          className="mb-16"
        />

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-24">
          {platforms.map((p, i) => (
            <PlatformCard key={i} platform={p} index={i} />
          ))}
        </div>

        {/* Training focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 mb-24">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-black p-7 sm:p-8">
              <category.icon className="w-5 h-5 text-zinc-500 mb-6" aria-hidden="true" />
              <h3 className="text-sm font-medium text-zinc-300 mb-5">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex gap-3 text-sm text-zinc-500">
                    <span className="text-primary/50 font-mono" aria-hidden="true">—</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* GitHub & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          
          {/* GitHub Activity */}
          <div>
            <Reveal className="mb-8 pb-4 border-b border-white/10">
              <h3 className="text-lg font-mono text-zinc-400">Open Source Activity</h3>
            </Reveal>
            <div className="border border-white/10 p-6 sm:p-8 bg-black overflow-x-auto">
              <GitHubCalendar 
                username="MDrakib-uddin" 
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                fontSize={12}
                theme={{
                  light: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  dark: ['#000000', '#1a1a1a', '#333333', '#808080', '#ffffff'],
                }}
              />
            </div>
          </div>

          {/* Highlights */}
          <div>
            <Reveal className="mb-8 pb-4 border-b border-white/10">
              <h3 className="text-lg font-mono text-zinc-400">Key Achievements</h3>
            </Reveal>
            <div className="space-y-4">
              {achievements.map((achievement, i) => (
                <div key={i} className="flex gap-6 items-start p-4 border border-white/10 bg-black group hover:bg-white/[0.02] transition-colors">
                  <div className="w-10 h-10 border border-white/10 flex flex-shrink-0 items-center justify-center text-zinc-500 group-hover:text-white">
                    <achievement.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h5 className="text-white font-medium">{achievement.title}</h5>
                      <span className="text-xs font-mono text-zinc-500">{achievement.year}</span>
                    </div>
                    <p className="text-sm text-zinc-500 mt-1">{achievement.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CompetitiveProgramming;