import React, { useState } from 'react';
import { Globe, Lock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useCyberShield } from '../../context/CyberShieldContext';

const WEBSITE_CASES = [
  {
    id: 'fw-1',
    url: 'https://paytm-kyc-update.example.invalid/login',
    hasHttps: true,
    title: 'Paytm KYC Verification Portal',
    clues: ['Lookalike domain (.example.invalid)', 'Asks for ATM PIN & OTP', 'Urgent 10-minute timer'],
    isFake: true,
    explanation:
      'Even though it shows a padlock (HTTPS), the domain is NOT paytm.com. HTTPS only encrypts your connection—it does not prove a site is legitimate.',
  },
  {
    id: 'fw-2',
    url: 'https://scholarships.gov.in/',
    hasHttps: true,
    title: 'National Scholarship Portal (Official)',
    clues: ['Official .gov.in domain', 'No upfront payment required', 'Standard government portal'],
    isFake: false,
    explanation:
      'Official Indian government portals end in .gov.in or .nic.in and never ask for bank PINs or registration fees to claim a scholarship.',
  },
  {
    id: 'fw-3',
    url: 'http://amaz0n-deals-india.example.invalid/checkout',
    hasHttps: false,
    title: 'Amaz0n Mega Clearance',
    clues: ['Typosquatting ("amaz0n" with a zero)', 'No HTTPS encryption', 'UPI-only checkout'],
    isFake: true,
    explanation:
      'Typosquatting replaces letters with numbers (0 for o) to trick fast readers. Always check the exact domain spelling.',
  },
];

export const FakeWebsitePage: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<'legit' | 'fake' | null>(null);
  const { addPoints } = useCyberShield();

  const current = WEBSITE_CASES[idx];

  const handleChoose = (choice: 'legit' | 'fake') => {
    if (answer) return;
    setAnswer(choice);
    const correct = (choice === 'fake' && current.isFake) || (choice === 'legit' && !current.isFake);
    if (correct) addPoints(20, `Fake Website Challenge: ${current.title}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Badge variant="cyan" className="mb-2">URL & Domain Inspection</Badge>
      <h1 className="font-heading text-3xl font-bold text-[#F8FAFC] mb-2">
        Fake Website Detection Challenge
      </h1>
      <p className="text-sm text-[#94A3B8] mb-8">
        Inspect the fictional browser bar and clues below. Never rely on the HTTPS padlock alone!
      </p>

      <Card className="p-6">
        <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-3 flex items-center gap-3 mb-5">
          {current.hasHttps ? (
            <Lock className="h-4 w-4 text-[#22C55E] shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-[#EF4444] shrink-0" />
          )}
          <code className="text-xs sm:text-sm text-slate-200 break-all">{current.url}</code>
        </div>

        <h2 className="font-heading text-xl font-semibold text-[#F8FAFC] flex items-center gap-2">
          <Globe className="h-5 w-5 text-[#3B82F6]" />
          {current.title}
        </h2>

        <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
          {current.clues.map((c) => (
            <li key={c}>• {c}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            variant={answer === 'legit' ? 'primary' : 'secondary'}
            disabled={answer !== null}
            onClick={() => handleChoose('legit')}
          >
            <CheckCircle2 className="h-4 w-4 text-[#22C55E]" /> Legitimate Website
          </Button>
          <Button
            variant={answer === 'fake' ? 'danger' : 'secondary'}
            disabled={answer !== null}
            onClick={() => handleChoose('fake')}
          >
            <AlertTriangle className="h-4 w-4 text-[#F59E0B]" /> Fake / Phishing Site
          </Button>
        </div>

        {answer && (
          <div className="mt-6 rounded-xl bg-[#0B1220] border border-slate-800 p-4">
            <p className="text-sm text-slate-200">{current.explanation}</p>
            <Button
              size="sm"
              className="mt-4"
              onClick={() => {
                setAnswer(null);
                setIdx((i) => (i + 1) % WEBSITE_CASES.length);
              }}
            >
              Next Website →
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};
