import type { PhishingEmail } from '../types/cybershield';

export const PHISHING_EMAILS: PhishingEmail[] = [
  {
    id: 'phish-1',
    difficulty: 'Beginner',
    senderName: 'Campus IT Helpdesk',
    senderEmail: 'support@campus-portal-verify.example.invalid',
    subject: 'URGENT: Your University Email Will Be Suspended in 2 Hours!',
    date: 'Today, 09:14 AM',
    body: [
      'Dear Student,',
      'Our system detected unusual login activity on your university account. If you do not verify your credentials within 2 hours, your email and exam portal access will be permanently suspended.',
      'Click the verification link below immediately to keep your account active.',
    ],
    links: [
      {
        text: 'Verify University Account Now',
        displayedUrl: 'http://campus-login-check.example.invalid/verify',
        isSuspicious: true,
      },
    ],
    attachments: [],
    isPhishing: true,
    warningSigns: [
      'Extreme urgency ("suspended in 2 hours")',
      'Unofficial external domain instead of your university domain',
      'Generic greeting ("Dear Student")',
    ],
    explanation:
      'Legitimate university IT teams do not threaten permanent account deletion within 2 hours or ask you to log in through external unverified domains.',
  },
  {
    id: 'phish-2',
    difficulty: 'Beginner',
    senderName: 'ExpressParcel Delivery',
    senderEmail: 'tracking@expressparcel-alerts.example.invalid',
    subject: 'Parcel #IN-88492 Held at Customs — Action Required',
    date: 'Today, 11:02 AM',
    body: [
      'Hello,',
      'Your package could not be delivered due to an unpaid ₹49 customs handling fee.',
      'Please pay the small fee using the link below within 24 hours, or your parcel will be returned to the sender.',
    ],
    links: [
      {
        text: 'Pay ₹49 Delivery Fee',
        displayedUrl: 'https://parcel-fee-pay.example.invalid/checkout',
        isSuspicious: true,
      },
    ],
    attachments: [],
    isPhishing: true,
    warningSigns: [
      'Unexpected parcel fee request',
      'Small payment trap designed to steal card/UPI details',
      'Suspicious non-official domain',
    ],
    explanation:
      'Delivery fee scams use small amounts (like ₹49) to trick users into entering card or UPI details on fake payment pages.',
  },
  {
    id: 'phish-3',
    difficulty: 'Beginner',
    senderName: 'National Scholarship Portal',
    senderEmail: 'noreply@scholarships.gov.in.example.invalid',
    subject: 'Congratulations! You Won a ₹50,000 Merit Grant',
    date: 'Yesterday, 04:45 PM',
    body: [
      'Dear Applicant,',
      'You have been randomly selected for a ₹50,000 student merit grant. To claim your funds, download and fill out the attached registration form and send your bank PIN for instant transfer.',
    ],
    links: [],
    attachments: [
      { filename: 'Scholarship_Claim_Form.exe', size: '1.4 MB', isSuspicious: true },
    ],
    isPhishing: true,
    warningSigns: [
      'Executable attachment (.exe) disguised as a form',
      'Asks for bank PIN (legitimate grants never ask for PINs)',
      'Spoofed subdomain (.gov.in.example.invalid)',
    ],
    explanation:
      'Never open .exe attachments claiming to be forms, and never share a bank PIN or OTP to receive a scholarship.',
  },
  {
    id: 'phish-4',
    difficulty: 'Beginner',
    senderName: 'GitHub',
    senderEmail: 'noreply@github.com.example.invalid',
    subject: '[GitHub] A new SSH key was added to your account',
    date: 'Yesterday, 02:10 PM',
    body: [
      'Hi Aarav,',
      'A new SSH key was recently added to your GitHub account. If you added this key, no further action is needed.',
      'If you did not add this key, please review your security settings directly by typing github.com in your browser.',
    ],
    links: [],
    attachments: [],
    isPhishing: false,
    warningSigns: [],
    explanation:
      'This is a standard security notification. Notice it addresses the user by name, does not pressure you to click an external link, and advises visiting the official site directly.',
  },
  {
    id: 'phish-5',
    difficulty: 'Intermediate',
    senderName: 'State Bank Security',
    senderEmail: 'alerts@statebank-secure-login.example.invalid',
    subject: 'Security Alert: Unauthorized ₹18,500 Debit Attempt',
    date: '2 days ago',
    body: [
      'Dear Customer,',
      'We blocked an unauthorized transaction of ₹18,500 on your debit card. Please confirm your identity by entering your net-banking password and OTP on our secure portal.',
    ],
    links: [
      {
        text: 'Cancel Transaction & Verify',
        displayedUrl: 'https://sbi-verify-secure.example.invalid/login',
        isSuspicious: true,
      },
    ],
    attachments: [],
    isPhishing: true,
    warningSigns: [
      'Requests net-banking password and OTP',
      'Lookalike domain unrelated to the real bank',
      'Creates panic about a large unauthorized debit',
    ],
    explanation:
      'Banks never ask for your password, PIN, or OTP via email links. Always check your official banking app directly.',
  },
  {
    id: 'phish-6',
    difficulty: 'Intermediate',
    senderName: 'College Library',
    senderEmail: 'library@yourcollege.edu.example.invalid',
    subject: 'Reminder: Book Return Due in 3 Days',
    date: '2 days ago',
    body: [
      'Hello Aarav,',
      'This is a friendly reminder that "Introduction to Algorithms" is due back at the Central Library on Friday.',
      'You can renew the book in person at the library desk or through the campus intranet.',
    ],
    links: [],
    attachments: [],
    isPhishing: false,
    warningSigns: [],
    explanation:
      'This email is legitimate: it contains specific context, no urgent threats, no suspicious links, and no requests for sensitive data.',
  },
  {
    id: 'phish-7',
    difficulty: 'Intermediate',
    senderName: 'HR Talent Team',
    senderEmail: 'hr-recruiting@techcorp-careers.example.invalid',
    subject: 'Immediate Internship Offer — ₹45,000/month Remote',
    date: '3 days ago',
    body: [
      'Hi,',
      'We saw your profile and selected you for a remote internship with zero interview required! To reserve your spot, please pay a ₹1,200 refundable laptop security deposit today.',
    ],
    links: [
      {
        text: 'Pay Refundable Deposit',
        displayedUrl: 'https://intern-deposit.example.invalid/pay',
        isSuspicious: true,
      },
    ],
    attachments: [{ filename: 'Offer_Letter.pdf', size: '240 KB', isSuspicious: false }],
    isPhishing: true,
    warningSigns: [
      'Job/internship offered without any interview',
      'Asks the applicant to pay a "security deposit"',
      'Unverified recruiting domain',
    ],
    explanation:
      'Legitimate employers never charge students a deposit or registration fee to start an internship.',
  },
  {
    id: 'phish-8',
    difficulty: 'Advanced',
    senderName: 'CloudDrive Storage',
    senderEmail: 'billing@clouddrive-support.example.invalid',
    subject: 'Your 100GB Student Plan Auto-Renewal Receipt',
    date: '4 days ago',
    body: [
      'Hello,',
      'Your annual student storage plan has been renewed for ₹1,999. If you did not authorize this charge, open the attached invoice to cancel and request a refund.',
    ],
    links: [],
    attachments: [{ filename: 'Invoice_8821.html', size: '48 KB', isSuspicious: true }],
    isPhishing: true,
    warningSigns: [
      'Unexpected .html attachment (often used to host offline phishing forms)',
      'Fake billing receipt designed to trigger panic',
    ],
    explanation:
      'Scammers attach .html files to bypass email link scanners. Opening them launches a fake login page in your browser.',
  },
  {
    id: 'phish-9',
    difficulty: 'Advanced',
    senderName: 'Youth Red Cross Coordinator',
    senderEmail: 'yrc@college.edu.example.invalid',
    subject: 'Schedule for Saturday Blood Donation & Cyber Safety Camp',
    date: '5 days ago',
    body: [
      'Dear Volunteers,',
      'Thank you for signing up for this Saturday’s awareness camp at the Main Auditorium. Please arrive by 9:00 AM with your student ID card.',
      'No online form or payment is required.',
    ],
    links: [],
    attachments: [],
    isPhishing: false,
    warningSigns: [],
    explanation:
      'This is a normal, safe announcement with clear event details and no requests for credentials, money, or risky downloads.',
  },
  {
    id: 'phish-10',
    difficulty: 'Advanced',
    senderName: 'Account Recovery Team',
    senderEmail: 'security@mail-recovery-center.example.invalid',
    subject: 'Password Reset Requested for Your Account',
    date: '6 days ago',
    body: [
      'Someone requested a password reset for your account. If this was NOT you, click the link below immediately to lock your account and enter your current password to confirm ownership.',
    ],
    links: [
      {
        text: 'Cancel Password Reset',
        displayedUrl: 'https://reset-cancel-auth.example.invalid/confirm',
        isSuspicious: true,
      },
    ],
    attachments: [],
    isPhishing: true,
    warningSigns: [
      'Asks for your CURRENT password to "cancel" a reset',
      'Suspicious external domain',
    ],
    explanation:
      'A real password reset email never asks you to enter your current password to cancel a request.',
  },
];
