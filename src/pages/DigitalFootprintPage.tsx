import React, { useState } from 'react';
import { Fingerprint, Eye, ShieldAlert, CheckCircle2, User } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { FOOTPRINT_ACTIONS } from '../data/footprintData';

export const DigitalFootprintPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(FOOTPRINT_ACTIONS[0].id);
  const [mitigatedIds, setMitigatedIds] = useState<string[]>([]);

  const selected = FOOTPRINT_ACTIONS.find((a) => a.id === selectedId) || FOOTPRINT_ACTIONS[0];

  const toggleMitigate = (id: string) => {
    setMitigatedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalRisk = FOOTPRINT_ACTIONS.reduce((acc, a) => acc + a.riskPoints, 0);
  const reducedRisk = FOOTPRINT_ACTIONS.filter((a) => mitigatedIds.includes(a.id)).reduce(
    (acc, a) => acc + a.riskPoints,
    0
  );
  const privacyScore = Math.round(((reducedRisk / totalRisk) * 70) + 30);

  const categoryColors: Record<string, 'blue' | 'amber' | 'red' | 'purple'> = {
    Public: 'blue',
    Private: 'red',
    Sensitive: 'amber',
    'Third-Party': 'purple',
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge variant="purple" className="mb-2">Interactive Profile Simulation</Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
          Digital Footprint Explorer
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
          Explore how everyday online actions on a fictional student profile connect to exposed
          personal information. Toggle mitigations to see how your educational Digital Privacy
          Score improves.
        </p>
      </div>

      {/* Fictional Profile Header + Score */}
      <Card className="mb-8 p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B82F6]/20 text-[#22D3EE]">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-[#F8FAFC]">
                Aarav Sharma (Fictional Student Profile)
              </h2>
              <p className="text-xs text-[#94A3B8]">
                @aarav_k99 • B.Tech Student • Active on 5 social & gaming platforms
              </p>
            </div>
          </div>

          <div className="w-full md:w-72">
            <ProgressBar
              value={privacyScore}
              max={100}
              label={`Educational Privacy Score (${mitigatedIds.length}/${FOOTPRINT_ACTIONS.length} mitigated)`}
              showPercent
            />
            <p className="mt-1.5 text-[11px] text-[#94A3B8]">
              Note: This score is an educational estimate based on your simulation choices, not an
              assessment of your real accounts.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Activity Cards */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#94A3B8]">
            Click an Online Activity
          </h2>
          {FOOTPRINT_ACTIONS.map((action) => {
            const isSelected = action.id === selected.id;
            const isMitigated = mitigatedIds.includes(action.id);
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => setSelectedId(action.id)}
                className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#17253F] border-[#3B82F6]'
                    : 'bg-[#111C30] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <Badge variant={categoryColors[action.category]}>{action.category}</Badge>
                  {isMitigated && (
                    <Badge variant="green">
                      <CheckCircle2 className="h-3 w-3" /> Mitigated
                    </Badge>
                  )}
                </div>
                <p className="font-heading text-sm font-semibold text-[#F8FAFC]">{action.title}</p>
              </button>
            );
          })}
        </div>

        {/* Detail & Connection Inspector */}
        <div className="lg:col-span-7">
          <Card className="p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Fingerprint className="h-5 w-5 text-[#22D3EE]" />
                  <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
                    {selected.title}
                  </h2>
                </div>
                <Badge variant={categoryColors[selected.category]}>{selected.category} Data</Badge>
              </div>

              <p className="text-sm text-slate-300 mb-5">{selected.actionDescription}</p>

              <div className="space-y-4">
                <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                  <p className="text-xs font-semibold text-[#22D3EE] mb-2 flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" /> What Information Is Exposed
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.exposedInfo.map((info) => (
                      <Badge key={info} variant="slate">{info}</Badge>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                  <p className="text-xs font-semibold text-[#F59E0B] mb-1">Who Might Access It</p>
                  <p className="text-xs text-slate-300">{selected.whoCanAccess}</p>
                </div>

                <div className="rounded-xl bg-[#0B1220] border border-slate-800 p-4">
                  <p className="text-xs font-semibold text-[#EF4444] mb-1 flex items-center gap-1.5">
                    <ShieldAlert className="h-3.5 w-3.5" /> Possible Privacy Consequences
                  </p>
                  <p className="text-xs text-slate-300">{selected.consequences}</p>
                </div>

                <div className="rounded-xl bg-[#0B1220] border border-[#22C55E]/30 p-4">
                  <p className="text-xs font-semibold text-[#22C55E] mb-1">How to Reduce Exposure</p>
                  <p className="text-xs text-slate-300">{selected.howToReduce}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-[#94A3B8]">
                Apply this privacy habit in the simulation:
              </span>
              <button
                type="button"
                onClick={() => toggleMitigate(selected.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                  mitigatedIds.includes(selected.id)
                    ? 'bg-[#22C55E] text-slate-950'
                    : 'bg-[#3B82F6] text-white hover:bg-[#2563EB]'
                }`}
              >
                {mitigatedIds.includes(selected.id)
                  ? '✓ Habit Applied'
                  : 'Apply Privacy Fix'}
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
