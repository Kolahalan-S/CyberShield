import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useCyberShield } from '../../context/CyberShieldContext';

const BROWSING_SCENARIOS = [
  {
    id: 'sb-1',
    title: 'Pop-up: "Your Browser Is Outdated! Download Update Now"',
    prompt: 'A random streaming site shows a flashing banner telling you to download Browser_Update.exe.',
    options: [
      { label: 'Download and run Browser_Update.exe', safe: false },
      { label: 'Close the tab and update your browser only via official browser settings', safe: true },
    ],
    explanation: 'Fake browser update pop-ups are a common way to distribute malware. Always update through your browser’s built-in About/Settings menu.',
  },
  {
    id: 'sb-2',
    title: 'Unknown Browser Extension Requesting "Read & Change All Data"',
    prompt: 'A free coupon extension asks for permission to read and modify all data on every website you visit.',
    options: [
      { label: 'Cancel installation and stick to trusted, minimal extensions', safe: true },
      { label: 'Install it anyway to save ₹50', safe: false },
    ],
    explanation: 'Over-privileged extensions can read passwords, session cookies, and banking pages.',
  },
];

export const SafeBrowsingPage: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const { addPoints } = useCyberShield();

  const current = BROWSING_SCENARIOS[idx];

  const handlePick = (i: number) => {
    if (chosen !== null) return;
    setChosen(i);
    if (current.options[i].safe) {
      addPoints(20, `Safe Browsing: ${current.title}`);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Badge variant="amber" className="mb-2">Browser Hygiene</Badge>
      <h1 className="font-heading text-3xl font-bold text-[#F8FAFC] mb-2">
        Safe Browsing Challenge
      </h1>
      <p className="text-sm text-[#94A3B8] mb-8">
        Choose the safest action when faced with risky downloads, pop-ups, and extensions.
      </p>

      <Card className="p-6">
        <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">{current.title}</h2>
        <p className="mt-2 text-sm text-slate-300">{current.prompt}</p>

        <div className="mt-6 space-y-3">
          {current.options.map((opt, i) => (
            <button
              key={opt.label}
              type="button"
              disabled={chosen !== null}
              onClick={() => handlePick(i)}
              className={`w-full text-left rounded-xl p-4 border text-sm cursor-pointer transition-colors ${
                chosen === i
                  ? opt.safe
                    ? 'bg-[#22C55E]/15 border-[#22C55E] text-[#F8FAFC]'
                    : 'bg-[#EF4444]/15 border-[#EF4444] text-[#F8FAFC]'
                  : 'bg-[#0B1220] border-slate-800 text-slate-200 hover:border-[#3B82F6]/50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {chosen !== null && (
          <div className="mt-6 rounded-xl bg-[#0B1220] border border-slate-800 p-4">
            <div className="flex items-center gap-2 mb-1">
              {current.options[chosen].safe ? (
                <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-[#EF4444]" />
              )}
              <span className="font-semibold text-sm text-[#F8FAFC]">
                {current.options[chosen].safe ? 'Safe Choice!' : 'Risky Choice'}
              </span>
            </div>
            <p className="text-xs text-slate-300">{current.explanation}</p>
            <Button
              size="sm"
              className="mt-4"
              onClick={() => {
                setChosen(null);
                setIdx((i) => (i + 1) % BROWSING_SCENARIOS.length);
              }}
            >
              Next Scenario →
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};
