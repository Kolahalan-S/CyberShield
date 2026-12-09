import React, { useState } from 'react';
import {
  Mail,
  AlertTriangle,
  CheckCircle2,
  Link2,
  Paperclip,
  Eye,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PHISHING_EMAILS } from '../data/phishingEmails';
import { useCyberShield } from '../context/CyberShieldContext';
import type { Difficulty } from '../types/cybershield';

export const PhishingSimulatorPage: React.FC = () => {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'legitimate' | 'suspicious' | null>(null);
  const [showSenderDetails, setShowSenderDetails] = useState(false);
  const [inspectedLink, setInspectedLink] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const { recordPhishingResult } = useCyberShield();

  const scenarios =
    difficultyFilter === 'All'
      ? PHISHING_EMAILS
      : PHISHING_EMAILS.filter((e) => e.difficulty === difficultyFilter);

  const currentEmail = scenarios[currentIndex];

  const handleSelect = (choice: 'legitimate' | 'suspicious') => {
    if (selectedAnswer || !currentEmail) return;
    setSelectedAnswer(choice);
    const isCorrect =
      (choice === 'suspicious' && currentEmail.isPhishing) ||
      (choice === 'legitimate' && !currentEmail.isPhishing);
    if (isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= scenarios.length) {
      const pct = Math.round((score / scenarios.length) * 100);
      recordPhishingResult(scenarios.length, score, pct);
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowSenderDetails(false);
      setInspectedLink(null);
    }
  };

  const handleRestart = (newFilter?: 'All' | Difficulty) => {
    if (newFilter) setDifficultyFilter(newFilter);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowSenderDetails(false);
    setInspectedLink(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / scenarios.length) * 100);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Card className="p-8 text-center">
          <CheckCircle2 className="h-12 w-12 text-[#22C55E] mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">
            Phishing Simulation Complete!
          </h1>
          <p className="mt-2 text-sm text-[#94A3B8]">
            You correctly identified <strong className="text-[#F8FAFC]">{score}</strong> out of{' '}
            <strong className="text-[#F8FAFC]">{scenarios.length}</strong> emails ({pct}%).
          </p>
          <div className="mt-6 max-w-md mx-auto">
            <ProgressBar value={score} max={scenarios.length} label="Detection Accuracy" showPercent />
          </div>
          <p className="mt-4 text-xs text-[#22D3EE]">+{score * 15} CyberShield points earned!</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={() => handleRestart()}>
              <RotateCcw className="h-4 w-4" />
              Play Again
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const isCorrect =
    selectedAnswer !== null &&
    ((selectedAnswer === 'suspicious' && currentEmail.isPhishing) ||
      (selectedAnswer === 'legitimate' && !currentEmail.isPhishing));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="cyan" className="mb-2">Simulated Inbox</Badge>
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">
            Phishing Email Detection Simulator
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Inspect sender details, links, and attachments safely. All emails and URLs are
            fictional.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => handleRestart(lvl)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                difficultyFilter === lvl
                  ? 'bg-[#3B82F6] text-white'
                  : 'bg-[#111C30] text-[#94A3B8] border border-slate-800 hover:text-[#F8FAFC]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <ProgressBar
          value={currentIndex + 1}
          max={scenarios.length}
          label={`Email ${currentIndex + 1} of ${scenarios.length} • Score: ${score}`}
          showPercent
        />
      </div>

      {/* Email Client UI */}
      <Card className="p-0 overflow-hidden">
        <div className="border-b border-slate-800 bg-[#0E1728] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B82F6]/20 text-[#22D3EE]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-semibold text-[#F8FAFC]">
                {currentEmail.subject}
              </h2>
              <p className="text-xs text-[#94A3B8]">
                From: <span className="text-slate-200">{currentEmail.senderName}</span> •{' '}
                {currentEmail.date}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="slate">{currentEmail.difficulty}</Badge>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setShowSenderDetails((s) => !s)}
            >
              <Eye className="h-3.5 w-3.5" />
              {showSenderDetails ? 'Hide Sender' : 'Inspect Sender'}
            </Button>
          </div>
        </div>

        {showSenderDetails && (
          <div className="bg-[#0B1220] border-b border-slate-800 px-6 py-3 text-xs text-[#94A3B8]">
            <span className="font-semibold text-[#22D3EE]">Sender Address: </span>
            <code className="text-slate-200">{currentEmail.senderEmail}</code>
          </div>
        )}

        <div className="p-6 space-y-4 text-sm text-slate-200 leading-relaxed">
          {currentEmail.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          {currentEmail.links.length > 0 && (
            <div className="pt-2 space-y-2">
              {currentEmail.links.map((lnk, idx) => (
                <div key={idx} className="rounded-xl bg-[#0B1220] border border-slate-800 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#3B82F6] underline font-medium">
                      <Link2 className="h-4 w-4" />
                      {lnk.text}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setInspectedLink(
                          inspectedLink === lnk.displayedUrl ? null : lnk.displayedUrl
                        )
                      }
                    >
                      Inspect Destination URL
                    </Button>
                  </div>
                  {inspectedLink === lnk.displayedUrl && (
                    <p className="mt-2 text-xs text-[#F59E0B] font-mono break-all">
                      Safe Preview (Not Opened): {lnk.displayedUrl}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {currentEmail.attachments.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-2">
              {currentEmail.attachments.map((att, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1220] border border-slate-800 px-3 py-2 text-xs text-slate-300"
                >
                  <Paperclip className="h-3.5 w-3.5 text-[#94A3B8]" />
                  <span>{att.filename}</span>
                  <span className="text-[#94A3B8]">({att.size})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Decision Bar */}
        <div className="border-t border-slate-800 bg-[#0E1728] px-6 py-5">
          <p className="text-sm font-semibold text-[#F8FAFC] mb-3">
            Is this email legitimate or suspicious?
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedAnswer === 'legitimate' ? 'primary' : 'secondary'}
              disabled={selectedAnswer !== null}
              onClick={() => handleSelect('legitimate')}
            >
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
              Legitimate
            </Button>
            <Button
              variant={selectedAnswer === 'suspicious' ? 'danger' : 'secondary'}
              disabled={selectedAnswer !== null}
              onClick={() => handleSelect('suspicious')}
            >
              <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
              Suspicious (Phishing)
            </Button>
          </div>
        </div>
      </Card>

      {/* Post-Answer Feedback */}
      {selectedAnswer && (
        <Card
          className={`mt-6 border ${
            isCorrect ? 'border-[#22C55E]/50' : 'border-[#EF4444]/50'
          }`}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className={`h-6 w-6 shrink-0 mt-0.5 ${
                isCorrect ? 'text-[#22C55E]' : 'text-[#EF4444]'
              }`}
            />
            <div className="flex-1">
              <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                {isCorrect ? 'Correct Assessment!' : 'Not Quite — Here’s Why'}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{currentEmail.explanation}</p>

              {currentEmail.warningSigns.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B] mb-2">
                    Warning Signs Identified
                  </p>
                  <ul className="space-y-1">
                    {currentEmail.warningSigns.map((sign, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                        {sign}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5">
                <Button onClick={handleNext}>
                  {currentIndex + 1 >= scenarios.length ? 'View Final Summary' : 'Next Email →'}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
