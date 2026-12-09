import type { ScamScenario } from '../types/cybershield';

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: 'scam-1',
    title: '90% Off Flagship Smartphone Ad',
    category: 'Fake Shopping Discount',
    difficulty: 'Beginner',
    platform: 'Social Media Ad',
    sender: 'MegaDeals-Store-Today',
    message:
      'FLASH SALE! Brand new flagship phone for ₹4,999 (MRP ₹79,999). Only 3 left! Pay via UPI within 5 minutes. No Cash on Delivery.',
    verdict: 'fraudulent',
    warningSigns: ['Unrealistic 90% discount', 'Artificial 5-minute countdown', 'No Cash on Delivery / UPI only'],
    availableFlags: [
      'Unrealistic 90% discount',
      'Artificial 5-minute countdown',
      'No Cash on Delivery / UPI only',
      'Verified brand badge',
    ],
    explanation:
      'Scammers lure buyers with impossible discounts and urgent countdowns, then vanish after receiving prepaid UPI payments.',
  },
  {
    id: 'scam-2',
    title: 'UPI QR Code to "Receive" Prize Money',
    category: 'Suspicious QR Code Campaign',
    difficulty: 'Beginner',
    platform: 'WhatsApp Message',
    sender: '+91 98XXX-XXXXX (Unknown)',
    message:
      'Congratulations! You won ₹15,000 in our lucky draw. Scan the attached QR code and enter your UPI PIN to receive the money into your bank account.',
    verdict: 'fraudulent',
    warningSigns: ['Asks to enter UPI PIN to receive money', 'Unsolicited prize claim', 'Unknown sender'],
    availableFlags: [
      'Asks to enter UPI PIN to receive money',
      'Unsolicited prize claim',
      'Unknown sender',
      'Official bank domain',
    ],
    explanation:
      'You NEVER enter a UPI PIN or scan a QR code to receive money. Scanning and entering your PIN always sends money out of your account.',
  },
  {
    id: 'scam-3',
    title: 'Part-Time "Like Videos & Earn ₹3,000/Day"',
    category: 'Fake Job Offer',
    difficulty: 'Intermediate',
    platform: 'Telegram / SMS',
    sender: 'HR_Task_Official',
    message:
      'Earn ₹3,000–₹5,000 daily from home just by liking YouTube videos! Join our Telegram group and deposit ₹1,000 to unlock VIP high-paying tasks.',
    verdict: 'fraudulent',
    warningSigns: ['Requires upfront deposit', 'Unrealistic pay for simple tasks', 'Recruiting via random Telegram'],
    availableFlags: [
      'Requires upfront deposit',
      'Unrealistic pay for simple tasks',
      'Recruiting via random Telegram',
      'Standard interview process',
    ],
    explanation:
      'Task-based job scams pay small amounts initially to build trust, then demand larger deposits for "VIP tasks" and block the victim.',
  },
  {
    id: 'scam-4',
    title: 'Fake Customer Support Reply',
    category: 'Fake Customer Support',
    difficulty: 'Intermediate',
    platform: 'X (Twitter) / Instagram',
    sender: '@Airline_Helpdesk_24x7',
    message:
      'We are sorry for your flight delay! Please DM us your PNR, phone number, and card details or call our toll-free number 98XXXXXXXX for an instant refund.',
    verdict: 'fraudulent',
    warningSigns: ['Asks for card details in DM', 'Personal mobile number instead of official helpline', 'Unverified handle'],
    availableFlags: [
      'Asks for card details in DM',
      'Personal mobile number instead of official helpline',
      'Unverified handle',
      'Official website link',
    ],
    explanation:
      'Scammers monitor public complaints on social media and reply from lookalike handles to steal card details or install remote-access apps.',
  },
  {
    id: 'scam-5',
    title: 'Guaranteed 40% Weekly Crypto Returns',
    category: 'Investment Fraud',
    difficulty: 'Advanced',
    platform: 'Instagram DM',
    sender: 'CryptoMentor_Pro',
    message:
      'My students double their money every 10 days using my AI trading bot. Minimum investment ₹5,000. Zero risk, 100% guaranteed profit!',
    verdict: 'fraudulent',
    warningSigns: ['Promises guaranteed high returns', 'Claims zero risk', 'Pressures quick investment'],
    availableFlags: [
      'Promises guaranteed high returns',
      'Claims zero risk',
      'Pressures quick investment',
      'SEBI registered disclosure',
    ],
    explanation:
      'No legitimate investment offers guaranteed 40% weekly returns with zero risk. This is a classic Ponzi/advance-fee fraud.',
  },
  {
    id: 'scam-6',
    title: 'College Fest Official Registration',
    category: 'Legitimate Event',
    difficulty: 'Beginner',
    platform: 'College Noticeboard / Email',
    sender: 'cultural.committee@yourcollege.edu.example.invalid',
    message:
      'Registrations are open for the Annual Tech & Cyber Safety Fest! Sign up at the Student Union desk or on the official college portal. Entry is free with your student ID.',
    verdict: 'safe',
    warningSigns: [],
    availableFlags: [
      'Free entry with student ID',
      'Official college portal',
      'Upfront crypto deposit',
      'Urgent 5-minute countdown',
    ],
    explanation:
      'This is a safe, legitimate campus announcement with verifiable in-person and official portal registration.',
  },
];
