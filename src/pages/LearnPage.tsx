import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, BookOpen, ShieldAlert, Globe, Lock, FileWarning } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { LEARNING_MODULES } from '../data/learningModules';
import { useCyberShield } from '../context/CyberShieldContext';

const EXTRA_MODULES = [
  {
    title: 'Fake Website Detection Challenge',
    desc: 'Inspect lookalike URLs, HTTPS myths, and fake payment pages.',
    to: '/learn/fake-websites',
    icon: <Globe className="h-5 w-5 text-[#22D3EE]" />,
    tag: 'Interactive',
  },
  {
    title: 'Social Media Privacy Simulator',
    desc: 'Toggle visibility, location, and tagging settings on a mock profile.',
    to: '/learn/social-privacy',
    icon: <Lock className="h-5 w-5 text-[#3B82F6]" />,
    tag: 'Simulator',
  },
  {
    title: 'Safe Browsing Challenge',
    desc: 'Handle suspicious downloads, pop-ups, and unknown browser extensions.',
    to: '/learn/safe-browsing',
    icon: <ShieldAlert className="h-5 w-5 text-[#F59E0B]" />,
    tag: 'Scenario Quiz',
  },
  {
    title: 'Terminology Explorer',
    desc: 'Interactive flashcards & matching game for 10+ key cyber terms.',
    to: '/learn/terminology',
    icon: <BookOpen className="h-5 w-5 text-[#8B5CF6]" />,
    tag: 'Flashcards',
  },
  {
    title: 'Cyber Crime Reporting Guide',
    desc: 'Official Indian reporting steps: cybercrime.gov.in & 1930 helpline.',
    to: '/learn/reporting-guide',
    icon: <FileWarning className="h-5 w-5 text-[#22C55E]" />,
    tag: 'Official Guide',
  },
];

export const LearnPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const { progress, completeModule } = useCyberShield();

  const categories = ['All', 'Threats', 'Security', 'Privacy', 'Wellbeing'];

  const filtered = LEARNING_MODULES.filter((m) => {
    const matchesCat = category === 'All' || m.category === category;
    const q = query.toLowerCase();
    const matchesQuery =
      m.title.toLowerCase().includes(q) ||
      m.shortDescription.toLowerCase().includes(q) ||
      m.keyTakeaways.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge variant="cyan" className="mb-2">Curriculum Explorer</Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
          Cybersecurity Learning Modules
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
          Search topics, review key takeaways, mark modules complete to earn points, and launch
          hands-on simulators.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules (e.g. phishing, password, privacy)..."
            aria-label="Search learning modules"
            className="w-full rounded-xl bg-[#111C30] border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#3B82F6] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#3B82F6] text-white'
                  : 'bg-[#111C30] text-[#94A3B8] border border-slate-800 hover:text-[#F8FAFC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Core 8 Modules */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((mod) => {
          const isDone = progress.completedModules.includes(mod.id);
          return (
            <Card key={mod.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="blue">{mod.category}</Badge>
                    <Badge variant="slate">{mod.difficulty}</Badge>
                  </div>
                  {isDone && (
                    <Badge variant="green">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </Badge>
                  )}
                </div>
                <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">{mod.title}</h2>
                <p className="mt-2 text-sm text-[#94A3B8]">{mod.shortDescription}</p>

                <ul className="mt-4 space-y-1.5">
                  {mod.keyTakeaways.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="text-[#22D3EE] mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={mod.route}
                  className="text-sm font-semibold text-[#22D3EE] hover:underline"
                >
                  Open Interactive Lab →
                </Link>
                <Button
                  size="sm"
                  variant={isDone ? 'secondary' : 'primary'}
                  disabled={isDone}
                  onClick={() => completeModule(mod.id, mod.title, 50)}
                >
                  {isDone ? 'Completed (+50 pts)' : 'Mark Complete (+50 pts)'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="text-center py-10">
          <p className="text-sm text-[#94A3B8]">No modules matched "{query}". Try another keyword.</p>
        </Card>
      )}

      {/* Additional Interactive Modules */}
      <div className="mt-14">
        <h2 className="font-heading text-2xl font-bold text-[#F8FAFC] mb-2">
          Additional Interactive Labs & Guides
        </h2>
        <p className="text-sm text-[#94A3B8] mb-6">
          Deepen your skills with specialized mini-challenges and official reporting resources.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRA_MODULES.map((item) => (
            <Link key={item.to} to={item.to} className="group">
              <Card hover className="h-full flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1220] border border-slate-800">
                      {item.icon}
                    </div>
                    <Badge variant="purple">{item.tag}</Badge>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#94A3B8]">{item.desc}</p>
                </div>
                <span className="mt-4 text-xs font-medium text-[#3B82F6] group-hover:text-[#22D3EE]">
                  Launch →
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
