import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Flame,
  ShieldCheck,
  Target,
  Trophy,
  RotateCcw,
  Clock,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { BADGE_DEFINITIONS, useCyberShield } from '../context/CyberShieldContext';
import { CYBER_CHALLENGES, LEARNING_MODULES } from '../data/learningModules';

export const DashboardPage: React.FC = () => {
  const { progress, completeChallenge, resetProgress } = useCyberShield();

  const modulesPercent = Math.round(
    (progress.completedModules.length / LEARNING_MODULES.length) * 100
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Badge variant="cyan" className="mb-2">Personal Progress</Badge>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
            My CyberShield Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Track your learning points, streaks, challenges, and unlocked achievement badges.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (window.confirm('Reset all locally saved CyberShield progress?')) {
              resetProgress();
            }
          }}
        >
          <RotateCcw className="h-4 w-4" />
          Reset Progress
        </Button>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-8">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">Total Points</span>
            <Trophy className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-[#F8FAFC]">{progress.points}</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">Modules Completed</span>
            <ShieldCheck className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-[#F8FAFC]">
            {progress.completedModules.length}/{LEARNING_MODULES.length}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">Learning Streak</span>
            <Flame className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-[#F8FAFC]">
            {progress.streak.current} {progress.streak.current === 1 ? 'day' : 'days'}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">Challenges Done</span>
            <Target className="h-4 w-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-[#F8FAFC]">
            {progress.completedChallenges.length}/{CYBER_CHALLENGES.length}
          </p>
        </Card>
      </div>

      {/* Overall Progress & Simulator Scores */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
        <Card className="lg:col-span-2">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC] mb-4">
            Overall Learning Journey
          </h2>
          <ProgressBar
            value={progress.completedModules.length}
            max={LEARNING_MODULES.length}
            label="Core Curriculum Progress"
            showPercent
          />
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
              <p className="text-xs text-[#94A3B8]">Phishing Best Score</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#22D3EE]">
                {progress.phishingStats.bestScore}%
              </p>
            </div>
            <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
              <p className="text-xs text-[#94A3B8]">Scam Game High Score</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#F59E0B]">
                {progress.scamGameStats.highScore} pts
              </p>
            </div>
            <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
              <p className="text-xs text-[#94A3B8]">Privacy Assessment</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#22C55E]">
                {progress.privacyAssessment.completed
                  ? `${progress.privacyAssessment.score}%`
                  : 'Not taken'}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#94A3B8]">
            {modulesPercent === 100
              ? 'Congratulations! You have completed all 8 core learning modules.'
              : 'Complete modules in the Learn section and run simulators to unlock more badges.'}
          </p>
        </Card>

        {/* Recent Activity Timeline */}
        <Card>
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#3B82F6]" />
            Learning Timeline
          </h2>
          {progress.activityHistory.length === 0 ? (
            <p className="text-xs text-[#94A3B8]">
              No activity recorded yet. Start a simulator or complete a module to see your
              timeline!
            </p>
          ) : (
            <ul className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {progress.activityHistory.slice(0, 6).map((act) => (
                <li
                  key={act.id}
                  className="flex items-start justify-between gap-2 text-xs border-b border-slate-800/70 pb-2"
                >
                  <span className="text-slate-300">{act.title}</span>
                  {act.points > 0 && (
                    <span className="shrink-0 font-semibold text-[#22C55E]">+{act.points}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Achievement Badges */}
      <div className="mb-10">
        <h2 className="font-heading text-xl font-bold text-[#F8FAFC] mb-4">
          Achievement Badges ({progress.unlockedBadges.length}/{BADGE_DEFINITIONS.length})
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <Card
                key={badge.id}
                className={`p-5 ${
                  unlocked ? 'border-[#22C55E]/40 bg-[#111C30]' : 'opacity-60 bg-[#0E1728]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      unlocked
                        ? 'bg-[#22C55E]/15 text-[#22C55E]'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-sm font-semibold text-[#F8FAFC]">
                        {badge.title}
                      </h3>
                      {unlocked && <Badge variant="green">Unlocked</Badge>}
                    </div>
                    <p className="mt-1 text-xs text-[#94A3B8]">{badge.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Cyber Safety Challenges */}
      <div>
        <h2 className="font-heading text-xl font-bold text-[#F8FAFC] mb-4">
          Cyber Safety Challenges (Daily & Weekly)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CYBER_CHALLENGES.map((ch) => {
            const done = progress.completedChallenges.includes(ch.id);
            return (
              <Card key={ch.id} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={ch.type === 'Daily' ? 'cyan' : 'purple'}>{ch.type}</Badge>
                    <span className="text-xs font-semibold text-[#F59E0B]">+{ch.points} pts</span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">{ch.title}</h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">{ch.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <Link to={ch.targetRoute} className="text-xs font-medium text-[#22D3EE] hover:underline">
                    Go to Activity →
                  </Link>
                  <Button
                    size="sm"
                    variant={done ? 'secondary' : 'success'}
                    disabled={done}
                    onClick={() => completeChallenge(ch.id, ch.title, ch.points)}
                  >
                    {done ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                      </>
                    ) : (
                      'Claim Challenge'
                    )}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
