import React from 'react';
import { ExternalLink, Phone, FileCheck2, ShieldAlert } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const ReportingGuidePage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Badge variant="green" className="mb-2">Official Resources (India)</Badge>
      <h1 className="font-heading text-3xl font-bold text-[#F8FAFC] mb-2">
        Cyber Crime Reporting Guide
      </h1>
      <p className="text-sm text-[#94A3B8] mb-8">
        CyberShield is an educational platform. If you experience real cyber fraud, financial scam,
        or online harassment in India, use the official government channels below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 border-[#22D3EE]/40">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC] mb-2">
            National Cyber Crime Reporting Portal
          </h2>
          <p className="text-xs text-[#94A3B8] mb-4">
            Official Government of India portal to report cybercrimes, online harassment,
            impersonation, and financial fraud.
          </p>
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            Visit cybercrime.gov.in <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Card>

        <Card className="p-6 border-[#22C55E]/40">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC] mb-2 flex items-center gap-2">
            <Phone className="h-5 w-5 text-[#22C55E]" /> Cyber Fraud Helpline: 1930
          </h2>
          <p className="text-xs text-[#94A3B8]">
            Call <strong className="text-[#F8FAFC]">1930</strong> immediately if you lose money to
            UPI, banking, or online payment fraud. Reporting within the "golden hour" helps
            authorities freeze fraudulent transfers.
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-heading text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
          <FileCheck2 className="h-5 w-5 text-[#22D3EE]" /> What Evidence to Keep Before Reporting
        </h2>
        <ul className="space-y-2 text-xs text-slate-300">
          <li>• Screenshots of messages, profiles, emails, or fake websites.</li>
          <li>• Transaction IDs, UPI reference numbers, and bank alert SMS (for financial fraud).</li>
          <li>• URLs, phone numbers, and timestamps of the incident.</li>
        </ul>
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-[11px] text-[#94A3B8]">
          <ShieldAlert className="h-4 w-4 text-[#F59E0B] shrink-0" />
          <span>
            Disclaimer: CyberShield provides educational guidance only and is not affiliated with
            law enforcement.
          </span>
        </div>
      </Card>
    </div>
  );
};
