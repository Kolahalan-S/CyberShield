import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  Lock,
  Fingerprint,
  MailWarning,
  AlertTriangle,
  KeyRound,
  UserCheck,
  HeartHandshake,
  GlobeLock,
  Smartphone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Target,
  Award,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { LEARNING_MODULES } from '../data/learningModules';

const MODULE_ICONS: Record<string, React.ReactNode> = {
  MailWarning: <MailWarning className="h-5 w-5 text-[#22D3EE]" />,
  AlertTriangle: <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />,
  KeyRound: <KeyRound className="h-5 w-5 text-[#3B82F6]" />,
  Fingerprint: <Fingerprint className="h-5 w-5 text-[#8B5CF6]" />,
  UserCheck: <UserCheck className="h-5 w-5 text-[#22C55E]" />,
  HeartHandshake: <HeartHandshake className="h-5 w-5 text-[#EC4899]" />,
  GlobeLock: <GlobeLock className="h-5 w-5 text-[#22D3EE]" />,
  Smartphone: <Smartphone className="h-5 w-5 text-[#3B82F6]" />,
};

const DEMO_STATS = [
  { label: 'Cyber Threats Explored', value: '12,400+', note: 'Illustrative demo' },
  { label: 'Learning Challenges Completed', value: '8,950+', note: 'Illustrative demo' },
  { label: 'Awareness Quizzes Taken', value: '6,320+', note: 'Illustrative demo' },
  { label: 'Safety Skills Mastered', value: '15,800+', note: 'Illustrative demo' },
];

const FEATURED_SIMULATORS = [
  {
    title: 'Phishing Email Simulator',
    description:
      'Inspect realistic fictional emails, check sender domains, preview link destinations safely, and spot social engineering.',
    to: '/phishing',
    badge: '10+ Scenarios',
    icon: <MailWarning className="h-6 w-6 text-[#22D3EE]" />,
  },
  {
    title: 'Spot the Scam Challenge',
    description:
      'Race against the clock to classify fake job offers, UPI/QR traps, and giveaway scams while building your streak.',
    to: '/scam-challenge',
    badge: 'Timed Game',
    icon: <AlertTriangle className="h-6 w-6 text-[#F59E0B]" />,
  },
  {
    title: 'Password Strength Analyzer',
    description:
      'Test password patterns 100% locally in your browser with zero storage or transmission, plus passphrase & MFA guides.',
    to: '/password',
    badge: 'Local-Only',
    icon: <KeyRound className="h-6 w-6 text-[#3B82F6]" />,
  },
  {
    title: 'Digital Footprint Explorer',
    description:
      'Click through a fictional student profile to see how everyday posts, tags, and permissions expose personal data.',
    to: '/digital-footprint',
    badge: 'Interactive Map',
    icon: <Fingerprint className="h-6 w-6 text-[#8B5CF6]" />,
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Explore a Topic', desc: 'Pick a cybersecurity module tailored to everyday student life.' },
  { step: '02', title: 'Run a Simulation', desc: 'Practice spotting phishing, scams, and privacy traps safely.' },
  { step: '03', title: 'Test Your Knowledge', desc: 'Take interactive quizzes and get instant, clear explanations.' },
  { step: '04', title: 'Complete Challenges', desc: 'Finish daily and weekly missions to build real habits.' },
  { step: '05', title: 'Track Progress', desc: 'Earn badges, maintain streaks, and review your dashboard.' },
];

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden cyber-grid-bg border-b border-slate-800/80">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/10 via-transparent to-[#0B1220]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <Badge variant="cyan" className="mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                Youth Red Cross Inspired Digital Safety Initiative
              </Badge>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl leading-tight">
                Your Digital World.{' '}
                <span className="bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] bg-clip-text text-transparent">
                  Your Responsibility.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                Learn to recognize online threats, protect your identity, and navigate the digital
                world with confidence.
              </p>
              <p className="mt-2 text-sm font-medium text-[#22D3EE]">
                “Think Before You Click. Stay Safe Online.”
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/25 transition-all"
                >
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/privacy-assessment"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/50 bg-[#111C30] hover:bg-[#17253F] px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-all"
                >
                  Test Your Cyber Awareness
                </Link>
              </div>
            </motion.div>

            {/* Visual Security Illustration Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-slate-800 bg-[#111C30]/90 p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#22D3EE]">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#F8FAFC]">CyberShield Defense</p>
                      <p className="text-xs text-[#94A3B8]">Interactive Learning Lab</p>
                    </div>
                  </div>
                  <Badge variant="green">Active</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                    <Lock className="h-5 w-5 text-[#3B82F6] mb-2" />
                    <p className="text-xs font-semibold text-[#F8FAFC]">Phishing Defense</p>
                    <p className="text-[11px] text-[#94A3B8] mt-1">Inspect links & senders</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                    <Fingerprint className="h-5 w-5 text-[#8B5CF6] mb-2" />
                    <p className="text-xs font-semibold text-[#F8FAFC]">Digital Footprint</p>
                    <p className="text-[11px] text-[#94A3B8] mt-1">Control public exposure</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                    <Target className="h-5 w-5 text-[#F59E0B] mb-2" />
                    <p className="text-xs font-semibold text-[#F8FAFC]">Scam Detection</p>
                    <p className="text-[11px] text-[#94A3B8] mt-1">Spot fraud & UPI traps</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                    <Award className="h-5 w-5 text-[#22C55E] mb-2" />
                    <p className="text-xs font-semibold text-[#F8FAFC]">Earn Badges</p>
                    <p className="text-[11px] text-[#94A3B8] mt-1">Track your safety streak</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cyber Awareness Statistics (Demonstration Data) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Platform Impact Snapshot
          </h2>
          <span className="text-xs text-[#94A3B8] bg-[#111C30] border border-slate-800 px-3 py-1 rounded-full">
            Note: Illustrative demonstration statistics, not live platform-wide telemetry
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DEMO_STATS.map((stat) => (
            <Card key={stat.label} className="p-5">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-[#22D3EE]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{stat.label}</p>
              <p className="mt-0.5 text-[11px] text-[#94A3B8]">{stat.note}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Interactive Experiences */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="blue" className="mb-2">Hands-On Labs</Badge>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Featured Interactive Experiences
            </h2>
          </div>
          <Link to="/dashboard" className="text-sm font-medium text-[#22D3EE] hover:underline">
            View My Progress →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURED_SIMULATORS.map((sim) => (
            <Link key={sim.to} to={sim.to} className="group">
              <Card hover className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1220] border border-slate-800">
                      {sim.icon}
                    </div>
                    <Badge variant="cyan">{sim.badge}</Badge>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                    {sim.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                    {sim.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#3B82F6] group-hover:text-[#22D3EE]">
                  Launch Simulator <ArrowRight className="h-4 w-4" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Learning Modules */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8">
          <Badge variant="purple" className="mb-2">Curriculum</Badge>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Explore Learning Modules
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Eight practical modules designed for college students and everyday internet users.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_MODULES.map((mod) => (
            <Link key={mod.id} to={mod.route} className="group">
              <Card hover className="h-full flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1220] border border-slate-800">
                      {MODULE_ICONS[mod.iconName]}
                    </div>
                    <Badge variant="slate">{mod.difficulty}</Badge>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                    {mod.shortDescription}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>{mod.duration}</span>
                  <span className="text-[#3B82F6] group-hover:text-[#22D3EE] font-medium">
                    Explore →
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* How CyberShield Works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Card className="p-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              How CyberShield Works
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Learn by doing—turn awareness into everyday digital habits in five simple steps.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="relative rounded-xl bg-[#0B1220] border border-slate-800 p-5">
                <span className="font-heading text-2xl font-bold text-[#3B82F6]/60">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-sm font-semibold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#111C30] via-[#17253F] to-[#111C30] border border-[#3B82F6]/30 p-8 sm:p-12 text-center">
          <CheckCircle2 className="h-10 w-10 text-[#22D3EE] mx-auto mb-4" />
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Ready to Build Your Digital Defense?
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-sm text-[#94A3B8]">
            Start with any interactive simulator or take the Online Privacy Assessment to see where
            you stand.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/phishing"
              className="rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-colors"
            >
              Try Phishing Simulator
            </Link>
            <Link
              to="/learn"
              className="rounded-xl border border-slate-700 bg-[#0B1220] hover:border-[#22D3EE]/50 px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors"
            >
              Browse All Modules
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
