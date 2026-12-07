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
    name: 'Codeforces',
    logo: codeforcesLogo,
    username: '@Rakib731',
    rating: 1294,
    status: 'Pupil',
    solved: 900,
    contests: 20,
    profile: 'https://codeforces.com/profile/Rakib731',
  },
  {
    name: 'CodeChef',
    logo: codechefLogo,
    username: '@rakib730',
    rating: 1707,
    status: '3★',
    solved: 64,
    contests: 5,
    profile: 'https://www.codechef.com/users/rakib730',
  },
  {
    name: 'LeetCode',
    logo: leetcodeLogo,
    username: '@rakib730',
    rating: 1538,
    status: 'Top 20%',
    solved: 200,
    contests: 10,
    profile: 'https://leetcode.com/u/rakib730/',
  },
  {
    name: 'HackerRank',
    logo: hackerrankLogo,
    username: '@rakibuddinraki11',
    rating: 0,
    status: 'Problem Solver',
    solved: 50,
    contests: 0,
    profile: 'https://www.hackerrank.com/rakibuddinraki11',
  },
  {
    name: 'AtCoder',
    logo: atcoderLogo,
    username: '@rakib730',
    rating: 48,
    status: 'Gray',
    solved: 20,
    contests: 5,
    profile: 'https://atcoder.jp/users/rakib730',
  },
  {
    name: 'LightOJ',
    logo: lightojLogo,
    username: '@rakib730',
    rating: 0,
    status: 'Intermediate',
    solved: 30,
    contests: 2,
    profile: 'https://lightoj.com/user/rakib730',
  },
];

const achievements = [
  { icon: Trophy, title: 'Codeforces Pupil', desc: 'Secured 1200+ rating in Codeforces', year: '2024' },
  { icon: Award, title: 'CodeChef 3-star Rating', desc: 'Achieved 1707 max rating (3★) in CodeChef', year: '2024' },
  { icon: Star, title: 'LeetCode 1500+ Rating', desc: 'Secured 1538 contest rating in LeetCode', year: '2024' },
];

const skillCategories = [
  {
    icon: Code,
    title: 'Algorithm Competency',
    skills: [
      'Dynamic Programming & Greedy Algorithms',
      'Graph Theory & Shortest-Path Algorithms',
      'Number Theory & Combinatorics',
      'Binary Search & Two Pointers',
      'Segment Trees & Fenwick Trees',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Training Regimen',
    skills: [
      '1,200+ algorithmic problems solved across judges',
      'Weekly timed virtual contest simulation',
      'Post-contest editorial analysis & upsolving',
      'Asymptotic time and memory optimization',
    ],
  },
];

const PlatformCard = ({ platform, index }: { platform: (typeof platforms)[0]; index: number }) => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div className="rounded-2xl bg-surface border border-border p-6 flex flex-col h-full group hover:border-primary/45 transition-all shadow-sm">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-11 h-11 rounded-xl border border-border bg-muted p-1.5 flex-shrink-0 overflow-hidden">
            <img
              src={platform.logo}
              alt={platform.name}
              className="w-full h-full object-cover rounded-lg opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </div>
          <div>
            <h3 className="font-display text-foreground font-semibold text-base">{platform.name}</h3>
            <div className="text-muted-foreground font-mono text-xs">{platform.username}</div>
          </div>
        </div>

        <div className="flex-1 space-y-3 font-mono text-xs">
          <div className="flex justify-between border-b border-border/70 pb-2">
            <span className="text-muted-foreground">Rating</span>
            <span className="text-foreground font-medium">{platform.rating || 'N/A'}</span>
          </div>
          <div className="flex justify-between border-b border-border/70 pb-2">
            <span className="text-muted-foreground">Status</span>
            <span className="text-primary font-medium">{platform.status}</span>
          </div>
          <div className="flex justify-between border-b border-border/70 pb-2">
            <span className="text-muted-foreground">Solved</span>
            <span className="text-foreground font-medium">{platform.solved}+</span>
          </div>
        </div>

        <a
          href={platform.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-xs font-mono text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-wider"
        >
          View Profile <FiArrowUpRight />
        </a>
      </div>
    </div>
  );
};

const CompetitiveProgramming = () => {
  return (
    <section
      id="competitive-programming"
      className="py-20 sm:py-24 bg-background border-t border-border font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Algorithmic Rigor"
          title="Competitive programming & open source"
          description="Consistent algorithmic problem solving that underpins clean, efficient implementations in PyTorch, C++, and production ML systems."
          className="mb-12"
        />

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {platforms.map((p, i) => (
            <PlatformCard key={p.name} platform={p} index={i} />
          ))}
        </div>

        {/* Training focus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {skillCategories.map((category) => (
            <div key={category.title} className="rounded-2xl border border-border bg-surface p-7 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                <category.icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-4">{category.title}</h3>
              <ul className="space-y-2.5">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="text-primary font-mono" aria-hidden="true">—</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* GitHub & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* GitHub Activity */}
          <div>
            <Reveal className="mb-5 pb-3 border-b border-border">
              <h3 className="font-display text-base font-semibold text-foreground">Open Source Contributions</h3>
            </Reveal>
            <div className="rounded-2xl border border-border p-6 bg-surface overflow-x-auto shadow-sm">
              <GitHubCalendar
                username="MDrakib-uddin"
                colorScheme="dark"
                blockSize={12}
                blockMargin={4}
                fontSize={12}
                theme={{
                  light: ['#ebedf0', '#c7d2fe', '#818cf8', '#6366f1', '#4338ca'],
                  dark: ['#0f172a', '#1e1b4b', '#3730a3', '#6366f1', '#22d3ee'],
                }}
              />
            </div>
          </div>

          {/* Highlights */}
          <div>
            <Reveal className="mb-5 pb-3 border-b border-border">
              <h3 className="font-display text-base font-semibold text-foreground">Contest Milestones</h3>
            </Reveal>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="flex gap-5 items-start p-5 rounded-2xl border border-border bg-surface group hover:border-primary/40 transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex flex-shrink-0 items-center justify-center text-primary">
                    <achievement.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h5 className="font-display text-foreground font-semibold">{achievement.title}</h5>
                      <span className="text-xs font-mono text-muted-foreground">{achievement.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{achievement.desc}</p>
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
