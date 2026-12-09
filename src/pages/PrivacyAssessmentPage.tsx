import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ShieldCheck, RotateCcw, AlertTriangle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PRIVACY_QUESTIONS } from '../data/privacyQuestions';
import { useCyberShield } from '../context/CyberShieldContext';

export const PrivacyAssessmentPage: React.FC = () => {
  const { progress, savePrivacyAssessment } = useCyberShield();
  const [answers, setAnswers] = useState<Record<string, number>>(
    progress.privacyAssessment.answers || {}
  );
  const [submitted, setSubmitted] = useState<boolean>(progress.privacyAssessment.completed);

  const allAnswered = PRIVACY_QUESTIONS.every((q) => answers[q.id] !== undefined);

  const totalScore = PRIVACY_QUESTIONS.reduce((acc, q) => acc + (answers[q.id] ?? 0), 0);
  const maxScore = PRIVACY_QUESTIONS.length * 10;
  const percentScore = Math.round((totalScore / maxScore) * 100);

  const handleSubmit = () => {
    if (!allAnswered) return;
    savePrivacyAssessment(percentScore, answers);
    setSubmitted(true);
  };

  const chartData = PRIVACY_QUESTIONS.map((q) => ({
    name: q.category,
    score: (answers[q.id] ?? 0) * 10,
  }));

  const strengths = PRIVACY_QUESTIONS.filter((q) => (answers[q.id] ?? 0) >= 8);
  const risks = PRIVACY_QUESTIONS.filter((q) => (answers[q.id] ?? 0) < 8);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge variant="cyan" className="mb-2">Self-Evaluation</Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
          Online Privacy Assessment
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
          Answer six quick questions about your digital habits to get a personalized privacy
          breakdown. Note: This score reflects your answers here and does not inspect your actual
          devices or accounts.
        </p>
      </div>

      {submitted ? (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
                  Your Privacy Awareness Score: {percentScore}%
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Saved locally in your browser. Retake anytime as your habits improve.
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSubmitted(false)}
              >
                <RotateCcw className="h-4 w-4" />
                Retake Assessment
              </Button>
            </div>

            <ProgressBar value={percentScore} max={100} showPercent />

            <div className="mt-8 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B1220',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={entry.score >= 80 ? '#22C55E' : entry.score >= 50 ? '#F59E0B' : '#EF4444'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-heading text-lg font-semibold text-[#22C55E] flex items-center gap-2 mb-3">
                <ShieldCheck className="h-5 w-5" /> Privacy Strengths ({strengths.length})
              </h3>
              {strengths.length === 0 ? (
                <p className="text-xs text-[#94A3B8]">
                  Complete the improvement suggestions on the right to build your strengths!
                </p>
              ) : (
                <ul className="space-y-2 text-xs text-slate-300">
                  {strengths.map((s) => (
                    <li key={s.id}>• {s.category}</li>
                  ))}
                </ul>
              )}
            </Card>

            <Card className="p-6">
              <h3 className="font-heading text-lg font-semibold text-[#F59E0B] flex items-center gap-2 mb-3">
                <AlertTriangle className="h-5 w-5" /> Areas to Improve ({risks.length})
              </h3>
              {risks.length === 0 ? (
                <p className="text-xs text-[#94A3B8]">No major risks detected from your answers!</p>
              ) : (
                <ul className="space-y-2 text-xs text-slate-300">
                  {risks.map((r) => {
                    const chosen = r.options.find((o) => o.score === answers[r.id]);
                    return (
                      <li key={r.id}>
                        <strong className="text-[#F8FAFC]">{r.category}:</strong>{' '}
                        {chosen?.feedback}
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="mt-4 pt-3 border-t border-slate-800">
                <Link to="/learn/social-privacy" className="text-xs font-medium text-[#22D3EE] hover:underline">
                  Practice in Social Media Privacy Simulator →
                </Link>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {PRIVACY_QUESTIONS.map((q, idx) => (
            <Card key={q.id} className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="blue">{q.category}</Badge>
                <span className="text-xs text-[#94A3B8]">
                  Question {idx + 1} of {PRIVACY_QUESTIONS.length}
                </span>
              </div>
              <h2 className="font-heading text-base font-semibold text-[#F8FAFC] mb-4">
                {q.question}
              </h2>
              <div className="space-y-2.5">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))}
                      className={`w-full text-left rounded-xl px-4 py-3 text-sm border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#3B82F6]/20 border-[#3B82F6] text-[#F8FAFC]'
                          : 'bg-[#0B1220] border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}

          <div className="flex justify-end">
            <Button size="lg" disabled={!allAnswered} onClick={handleSubmit}>
              View My Privacy Results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
