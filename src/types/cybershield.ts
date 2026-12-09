export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LearningModule {
  id: string;
  title: string;
  shortDescription: string;
  category: 'Threats' | 'Privacy' | 'Security' | 'Wellbeing';
  difficulty: Difficulty;
  duration: string;
  iconName: string;
  route: string;
  keyTakeaways: string[];
  actionTip: string;
}

export interface PhishingEmail {
  id: string;
  difficulty: Difficulty;
  senderName: string;
  senderEmail: string;
  replyToEmail?: string;
  subject: string;
  date: string;
  body: string[];
  links: { text: string; displayedUrl: string; isSuspicious: boolean }[];
  attachments: { filename: string; size: string; isSuspicious: boolean }[];
  isPhishing: boolean;
  warningSigns: string[];
  explanation: string;
}

export interface ScamScenario {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  platform: string;
  sender: string;
  message: string;
  verdict: 'safe' | 'suspicious' | 'fraudulent';
  warningSigns: string[];
  availableFlags: string[];
  explanation: string;
}

export interface FootprintAction {
  id: string;
  title: string;
  category: 'Public' | 'Private' | 'Sensitive' | 'Third-Party';
  actionDescription: string;
  exposedInfo: string[];
  whoCanAccess: string;
  consequences: string;
  howToReduce: string;
  riskPoints: number;
}

export interface CyberbullyingOption {
  id: string;
  label: string;
  isRecommended: boolean;
  consequence: string;
  guidance: string;
}

export interface CyberbullyingScenario {
  id: string;
  title: string;
  platform: string;
  situation: string;
  options: CyberbullyingOption[];
  evidenceTip: string;
}

export interface PrivacyQuestion {
  id: string;
  category: string;
  question: string;
  options: {
    label: string;
    score: number;
    feedback: string;
  }[];
}

export interface ChallengeItem {
  id: string;
  title: string;
  description: string;
  type: 'Daily' | 'Weekly';
  points: number;
  targetRoute: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ActivityEntry {
  id: string;
  title: string;
  points: number;
  timestamp: string;
}

export interface UserProgress {
  points: number;
  streak: {
    current: number;
    lastActiveDate: string;
  };
  completedModules: string[];
  phishingStats: {
    attempted: number;
    correct: number;
    bestScore: number;
  };
  scamGameStats: {
    highScore: number;
    bestStreak: number;
    scenariosSolved: number;
  };
  privacyAssessment: {
    completed: boolean;
    score: number;
    answers: Record<string, number>;
    completedAt?: string;
  };
  completedChallenges: string[];
  unlockedBadges: string[];
  activityHistory: ActivityEntry[];
}
