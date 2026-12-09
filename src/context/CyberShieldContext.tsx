import React, { createContext, useContext, useEffect, useState } from 'react';
import type { BadgeDefinition, UserProgress } from '../types/cybershield';

const STORAGE_KEY = 'cybershield_user_progress_v1';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-defender',
    title: 'First Defender',
    description: 'Complete your first cybersecurity learning module.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'scam-spotter',
    title: 'Scam Spotter',
    description: 'Successfully identify 5 or more suspicious scenarios.',
    iconName: 'SearchCheck',
  },
  {
    id: 'password-guardian',
    title: 'Password Guardian',
    description: 'Complete the Password Security learning module.',
    iconName: 'KeyRound',
  },
  {
    id: 'privacy-protector',
    title: 'Privacy Protector',
    description: 'Complete the Online Privacy Assessment.',
    iconName: 'Lock',
  },
  {
    id: 'digital-citizen',
    title: 'Digital Citizen',
    description: 'Complete all 8 core learning modules.',
    iconName: 'Globe',
  },
  {
    id: 'cybershield-champion',
    title: 'CyberShield Champion',
    description: 'Reach 500+ points and unlock 4+ badges.',
    iconName: 'Award',
  },
];

const DEFAULT_PROGRESS: UserProgress = {
  points: 0,
  streak: {
    current: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
  },
  completedModules: [],
  phishingStats: {
    attempted: 0,
    correct: 0,
    bestScore: 0,
  },
  scamGameStats: {
    highScore: 0,
    bestStreak: 0,
    scenariosSolved: 0,
  },
  privacyAssessment: {
    completed: false,
    score: 0,
    answers: {},
  },
  completedChallenges: [],
  unlockedBadges: [],
  activityHistory: [],
};

interface CyberShieldContextValue {
  progress: UserProgress;
  completeModule: (moduleId: string, title: string, points?: number) => void;
  recordPhishingResult: (attempted: number, correct: number, scorePercent: number) => void;
  recordScamGameResult: (score: number, streak: number, solvedCount: number) => void;
  savePrivacyAssessment: (score: number, answers: Record<string, number>) => void;
  completeChallenge: (challengeId: string, title: string, points: number) => void;
  addPoints: (points: number, title: string) => void;
  resetProgress: () => void;
}

const CyberShieldContext = createContext<CyberShieldContextValue | undefined>(undefined);

function computeBadges(p: UserProgress): string[] {
  const badges = new Set<string>();
  if (p.completedModules.length >= 1) badges.add('first-defender');
  if (p.scamGameStats.scenariosSolved >= 5 || p.phishingStats.correct >= 5) badges.add('scam-spotter');
  if (p.completedModules.includes('password-security')) badges.add('password-guardian');
  if (p.privacyAssessment.completed) badges.add('privacy-protector');
  if (p.completedModules.length >= 8) badges.add('digital-citizen');
  if (p.points >= 500 && badges.size >= 4) badges.add('cybershield-champion');
  return Array.from(badges);
}

function updateStreak(prev: UserProgress['streak']): UserProgress['streak'] {
  const today = new Date().toISOString().split('T')[0];
  if (prev.lastActiveDate === today) return prev;
  const last = new Date(prev.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  return {
    current: diffDays === 1 ? prev.current + 1 : 1,
    lastActiveDate: today,
  };
}

export const CyberShieldProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as UserProgress;
      return { ...DEFAULT_PROGRESS, ...parsed };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const appendActivity = (
    prev: UserProgress,
    title: string,
    points: number
  ): UserProgress['activityHistory'] => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      points,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...prev.activityHistory].slice(0, 20);
  };

  const addPoints = (points: number, title: string) => {
    setProgress((prev) => {
      const next: UserProgress = {
        ...prev,
        points: prev.points + points,
        streak: updateStreak(prev.streak),
        activityHistory: appendActivity(prev, title, points),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const completeModule = (moduleId: string, title: string, points = 50) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedModules.includes(moduleId);
      const earned = alreadyDone ? 0 : points;
      const next: UserProgress = {
        ...prev,
        points: prev.points + earned,
        streak: updateStreak(prev.streak),
        completedModules: alreadyDone
          ? prev.completedModules
          : [...prev.completedModules, moduleId],
        activityHistory: alreadyDone
          ? prev.activityHistory
          : appendActivity(prev, `Completed module: ${title}`, earned),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const recordPhishingResult = (attempted: number, correct: number, scorePercent: number) => {
    setProgress((prev) => {
      const earned = correct * 15;
      const next: UserProgress = {
        ...prev,
        points: prev.points + earned,
        streak: updateStreak(prev.streak),
        phishingStats: {
          attempted: prev.phishingStats.attempted + attempted,
          correct: prev.phishingStats.correct + correct,
          bestScore: Math.max(prev.phishingStats.bestScore, scorePercent),
        },
        activityHistory: appendActivity(
          prev,
          `Phishing Simulator (${correct}/${attempted} correct)`,
          earned
        ),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const recordScamGameResult = (score: number, streak: number, solvedCount: number) => {
    setProgress((prev) => {
      const next: UserProgress = {
        ...prev,
        points: prev.points + score,
        streak: updateStreak(prev.streak),
        scamGameStats: {
          highScore: Math.max(prev.scamGameStats.highScore, score),
          bestStreak: Math.max(prev.scamGameStats.bestStreak, streak),
          scenariosSolved: prev.scamGameStats.scenariosSolved + solvedCount,
        },
        activityHistory: appendActivity(prev, `Spot the Scam Game (${score} pts)`, score),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const savePrivacyAssessment = (score: number, answers: Record<string, number>) => {
    setProgress((prev) => {
      const earned = prev.privacyAssessment.completed ? 20 : 75;
      const next: UserProgress = {
        ...prev,
        points: prev.points + earned,
        streak: updateStreak(prev.streak),
        privacyAssessment: {
          completed: true,
          score,
          answers,
          completedAt: new Date().toISOString(),
        },
        activityHistory: appendActivity(
          prev,
          `Online Privacy Assessment (${score}% score)`,
          earned
        ),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const completeChallenge = (challengeId: string, title: string, points: number) => {
    setProgress((prev) => {
      if (prev.completedChallenges.includes(challengeId)) return prev;
      const next: UserProgress = {
        ...prev,
        points: prev.points + points,
        streak: updateStreak(prev.streak),
        completedChallenges: [...prev.completedChallenges, challengeId],
        activityHistory: appendActivity(prev, `Challenge: ${title}`, points),
      };
      next.unlockedBadges = computeBadges(next);
      return next;
    });
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <CyberShieldContext.Provider
      value={{
        progress,
        completeModule,
        recordPhishingResult,
        recordScamGameResult,
        savePrivacyAssessment,
        completeChallenge,
        addPoints,
        resetProgress,
      }}
    >
      {children}
    </CyberShieldContext.Provider>
  );
};

export function useCyberShield(): CyberShieldContextValue {
  const ctx = useContext(CyberShieldContext);
  if (!ctx) {
    throw new Error('useCyberShield must be used within a CyberShieldProvider');
  }
  return ctx;
}
