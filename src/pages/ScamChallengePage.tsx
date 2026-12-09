import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Timer,
  Trophy,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SCAM_SCENARIOS } from '../data/scamScenarios';
import { useCyberShield } from '../context/CyberShieldContext';

export const ScamChallengePage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [timedMode, setTimedMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [verdict, setVerdict] = useState<'safe' | 'suspicious' | 'fraudulent' | null>(null);
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const { recordScamGameResult } = useCyberShield();
  const current = SCAM_SCENARIOS[index];

  useEffect(() => {
    if (!timedMode || submitted || finished) return;
    if (timeLeft <= 0) {
      handleSubmit(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timedMode, timeLeft, submitted, finished]);

  const toggleFlag = (flag: string) => {
    if (submitted) return;
    setSelectedFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]
    );
  };

  const handleSubmit = (timedOut = false) => {
    if (submitted) return;
    setSubmitted(true);
    if (!timedOut && verdict === current.verdict) {
      const bonus = timedMode ? 25 : 20;
      const newStreak = streak + 1;
      setScore((s) => s + bonus);
      setStreak(newStreak);
      setBestStreak((b) => Math.max(b, newStreak));
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= SCAM_SCENARIOS.length) {
      recordScamGameResult(score, bestStreak, SCAM_SCENARIOS.length);
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setVerdict(null);
      setSelectedFlags([]);
      setSubmitted(false);
      setTimeLeft(30);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setVerdict(null);
    setSelectedFlags([]);
    setSubmitted(false);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setTimeLeft(30);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Card className="p-8 text-center">
          <Trophy className="h-12 w-12 text-[#F59E0B] mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">
            Scam Challenge Complete!
          </h1>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Final Score: <strong className="text-[#22D3EE]">{score} pts</strong> • Best Streak:{' '}
            <strong className="text-[#F59E0B]">{bestStreak}</strong>
          </p>
          <div className="mt-8">
            <Button onClick={handleRestart}>
              <RotateCcw className="h-4 w-4" />
              Play Again
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="amber" className="mb-2">Gamified Detection</Badge>
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">Spot the Scam Game</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Classify each scenario and identify the warning signs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTimedMode((t) => !t)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors ${
              timedMode
                ? 'bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#FBBF24]'
                : 'bg-[#111C30] border-slate-800 text-[#94A3B8]'
            }`}
          >
            <Timer className="h-4 w-4" />
            Timed Mode: {timedMode ? 'ON' : 'OFF'}
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#111C30] border border-slate-800 px-3 py-2 text-xs font-semibold text-[#F8FAFC]">
            <Flame className="h-4 w-4 text-[#F59E0B]" />
            Streak: {streak}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <ProgressBar
          value={index + 1}
          max={SCAM_SCENARIOS.length}
          label={`Scenario ${index + 1} of ${SCAM_SCENARIOS.length} • Score: ${score} pts`}
          showPercent
        />
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Badge variant="blue">{current.platform}</Badge>
            <Badge variant="slate">{current.difficulty}</Badge>
          </div>
          {timedMode && !submitted && (
            <Badge variant={timeLeft <= 10 ? 'red' : 'amber'}>
              <Timer className="h-3.5 w-3.5" /> {timeLeft}s left
            </Badge>
          )}
        </div>

        <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">{current.title}</h2>
        <p className="text-xs text-[#94A3B8] mt-1">From: {current.sender}</p>

        <div className="mt-4 rounded-xl bg-[#0B1220] border border-slate-800 p-4 text-sm text-slate-200 leading-relaxed">
          “{current.message}”
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-[#F8FAFC] mb-2.5">
            1. How would you classify this message?
          </p>
          <div className="flex flex-wrap gap-3">
            {(['safe', 'suspicious', 'fraudulent'] as const).map((v) => (
              <Button
                key={v}
                size="sm"
                variant={verdict === v ? 'primary' : 'secondary'}
                disabled={submitted}
                onClick={() => setVerdict(v)}
                className="capitalize"
              >
                {v}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-[#F8FAFC] mb-2.5">
            2. Select any warning signs you notice:
          </p>
          <div className="flex flex-wrap gap-2">
            {current.availableFlags.map((flag) => {
              const active = selectedFlags.includes(flag);
              return (
                <button
                  key={flag}
                  type="button"
                  disabled={submitted}
                  onClick={() => toggleFlag(flag)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3B82F6]/20 border-[#3B82F6] text-[#22D3EE]'
                      : 'bg-[#0B1220] border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {flag}
                </button>
              );
            })}
          </div>
        </div>

        {!submitted && (
          <div className="mt-6 pt-4 border-t border-slate-800">
            <Button disabled={!verdict} onClick={() => handleSubmit(false)}>
              Submit Answer
            </Button>
          </div>
        )}
      </Card>

      {submitted && (
        <Card
          className={`mt-6 border ${
            verdict === current.verdict ? 'border-[#22C55E]/50' : 'border-[#EF4444]/50'
          }`}
        >
          <div className="flex items-start gap-3">
            {verdict === current.verdict ? (
              <CheckCircle2 className="h-6 w-6 text-[#22C55E] shrink-0" />
            ) : (
              <ShieldAlert className="h-6 w-6 text-[#EF4444] shrink-0" />
            )}
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                {verdict === current.verdict
                  ? 'Great Catch!'
                  : `Correct Classification: ${current.verdict.toUpperCase()}`}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{current.explanation}</p>
              <div className="mt-4">
                <Button onClick={handleNext}>
                  {index + 1 >= SCAM_SCENARIOS.length ? 'See Final Results' : 'Next Scenario →'}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
