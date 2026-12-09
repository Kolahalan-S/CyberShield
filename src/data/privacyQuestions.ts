import type { PrivacyQuestion } from '../types/cybershield';

export const PRIVACY_QUESTIONS: PrivacyQuestion[] = [
  {
    id: 'pq-1',
    category: 'Social Visibility',
    question: 'Who can currently view your social media posts and stories?',
    options: [
      { label: 'Anyone on the internet (Public)', score: 3, feedback: 'Consider switching to Friends/Followers only.' },
      { label: 'Friends of friends', score: 6, feedback: 'Better, but Friends Only offers stronger control.' },
      { label: 'Only approved friends/followers', score: 10, feedback: 'Great! Limiting visibility reduces unwanted scraping.' },
    ],
  },
  {
    id: 'pq-2',
    category: 'Location Sharing',
    question: 'How do you handle location permissions on your phone?',
    options: [
      { label: 'Always Allow for most apps', score: 2, feedback: 'Many apps do not need background location.' },
      { label: 'Only While Using the App', score: 8, feedback: 'Good practice—limits background tracking.' },
      { label: 'Disabled except for maps/navigation', score: 10, feedback: 'Excellent location hygiene!' },
    ],
  },
  {
    id: 'pq-3',
    category: 'Authentication',
    question: 'Do you use Two-Factor Authentication (2FA) on your primary email and social accounts?',
    options: [
      { label: 'No, only passwords', score: 1, feedback: 'Enable 2FA immediately on your email and key accounts.' },
      { label: 'SMS-based OTP only', score: 7, feedback: 'Good start—authenticator apps are even stronger.' },
      { label: 'Yes, authenticator app or security key', score: 10, feedback: 'Strongest protection against account takeover!' },
    ],
  },
  {
    id: 'pq-4',
    category: 'Public Wi-Fi',
    question: 'What do you do when connected to free public Wi-Fi (cafés, stations, campus)?',
    options: [
      { label: 'Do banking and shopping normally', score: 2, feedback: 'Avoid sensitive logins on untrusted public Wi-Fi.' },
      { label: 'Browse general sites only', score: 7, feedback: 'Smart—save banking for mobile data or trusted networks.' },
      { label: 'Use mobile data or a trusted VPN for sensitive tasks', score: 10, feedback: 'Great habit for protecting traffic!' },
    ],
  },
  {
    id: 'pq-5',
    category: 'App Permissions',
    question: 'How often do you review third-party apps connected to your Google/social accounts?',
    options: [
      { label: 'Never checked', score: 2, feedback: 'Review connected apps and revoke ones you no longer use.' },
      { label: 'Once a year', score: 6, feedback: 'Good—try checking every few months.' },
      { label: 'Regularly remove unused apps', score: 10, feedback: 'Excellent third-party access hygiene!' },
    ],
  },
  {
    id: 'pq-6',
    category: 'Account Recovery',
    question: 'Are your account recovery email and phone number up to date?',
    options: [
      { label: 'Not sure / outdated', score: 3, feedback: 'Update recovery options so you never get locked out.' },
      { label: 'Updated and secured with 2FA', score: 10, feedback: 'Great—your recovery path is secure.' },
    ],
  },
];
