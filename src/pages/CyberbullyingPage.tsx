import React, { useState } from 'react';
import { HeartHandshake, ShieldCheck, AlertTriangle, ExternalLink, Phone } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CYBERBULLYING_SCENARIOS } from '../data/cyberbullyingData';
import { useCyberShield } from '../context/CyberShieldContext';

export const CyberbullyingPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const { addPoints } = useCyberShield();

  const current = CYBERBULLYING_SCENARIOS[index];
  const selectedOption = current.options.find((o) => o.id === selectedOptionId);

  const handleSelect = (optId: string) => {
    if (selectedOptionId) return;
    setSelectedOptionId(optId);
    const opt = current.options.find((o) => o.id === optId);
    if (opt?.isRecommended) {
      addPoints(20, `Cyberbullying scenario: ${current.title}`);
    }
  };

  const handleNext = () => {
    setSelectedOptionId(null);
    setIndex((i) => (i + 1) % CYBERBULLYING_SCENARIOS.length);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge variant="purple" className="mb-2">Digital Wellbeing & Safety</Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
          Cyberbullying Response Simulator
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
          Practice safe, supportive ways to respond to online harassment. Remember: harassment is
          never your fault, and you never have to handle it alone.
        </p>
      </div>

      <Card className="p-6 mb-8">
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="blue">{current.platform}</Badge>
          <span className="text-xs text-[#94A3B8]">
            Scenario {index + 1} of {CYBERBULLYING_SCENARIOS.length}
          </span>
        </div>

        <h2 className="font-heading text-xl font-semibold text-[#F8FAFC]">{current.title}</h2>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">{current.situation}</p>

        <div className="mt-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
            Choose your response:
          </p>
          {current.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={selectedOptionId !== null}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left rounded-xl p-4 border text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? opt.isRecommended
                      ? 'bg-[#22C55E]/15 border-[#22C55E] text-[#F8FAFC]'
                      : 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F8FAFC]'
                    : 'bg-[#0B1220] border-slate-800 text-slate-200 hover:border-[#3B82F6]/50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div className="mt-6 rounded-xl bg-[#0B1220] border border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2">
              {selectedOption.isRecommended ? (
                <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
              )}
              <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">
                {selectedOption.isRecommended ? 'Safe & Supportive Response' : 'Consider a Safer Approach'}
              </h3>
            </div>
            <p className="text-xs text-slate-300">
              <strong>Potential Consequence:</strong> {selectedOption.consequence}
            </p>
            <p className="text-xs text-[#22D3EE]">
              <strong>Guidance:</strong> {selectedOption.guidance}
            </p>
            <p className="text-xs text-[#94A3B8] border-t border-slate-800 pt-2">
              <strong>Evidence Tip:</strong> {current.evidenceTip}
            </p>
            <div className="pt-2">
              <Button size="sm" onClick={handleNext}>
                Next Scenario →
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Verified Indian Support Resources */}
      <Card className="p-6 border-[#3B82F6]/30">
        <div className="flex items-center gap-2.5 mb-3">
          <HeartHandshake className="h-5 w-5 text-[#22D3EE]" />
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Support & Official Reporting Resources (India)
          </h2>
        </div>
        <p className="text-xs text-[#94A3B8] mb-4">
          If you or someone you know experiences online harassment, blackmail, or cybercrime, reach
          out to a trusted person and use these official resources:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#0B1220] border border-slate-800 p-4 hover:border-[#22D3EE]/50 transition-colors"
          >
            <p className="font-semibold text-[#22D3EE] flex items-center gap-1">
              National Cyber Crime Portal <ExternalLink className="h-3 w-3" />
            </p>
            <p className="mt-1 text-[#94A3B8]">Report online harassment & cybercrime at cybercrime.gov.in</p>
          </a>
          <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
            <p className="font-semibold text-[#22C55E] flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" /> Cyber Fraud Helpline: 1930
            </p>
            <p className="mt-1 text-[#94A3B8]">24x7 national helpline for reporting financial cyber fraud.</p>
          </div>
          <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
            <p className="font-semibold text-[#F59E0B] flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" /> Childline India: 1098
            </p>
            <p className="mt-1 text-[#94A3B8]">24x7 emergency support for children and young people.</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
