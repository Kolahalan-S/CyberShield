import React, { useState } from 'react';
import { BookOpen, RotateCw } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const TERMS = [
  { term: 'Phishing', def: 'Deceptive emails or messages pretending to be trusted organizations to steal credentials or money.' },
  { term: 'Malware', def: 'Malicious software (viruses, trojans, spyware) designed to harm or gain unauthorized access to a device.' },
  { term: 'Ransomware', def: 'Malware that locks or encrypts your files and demands payment for their release.' },
  { term: 'Identity Theft', def: 'Using someone else’s personal information (Aadhaar, PAN, photos, bank details) without permission.' },
  { term: 'Social Engineering', def: 'Manipulating human psychology (urgency, fear, greed) to trick people into breaking security practices.' },
  { term: 'Encryption', def: 'Scrambling data into unreadable code so only authorized parties with the key can read it.' },
  { term: 'Authentication', def: 'Verifying who you are before granting access to an account or system.' },
  { term: 'Multifactor Authentication (MFA)', def: 'Requiring two or more verification factors (e.g., password + authenticator app) to log in.' },
  { term: 'Data Breach', def: 'An incident where confidential or personal data is accessed or leaked without authorization.' },
  { term: 'Digital Footprint', def: 'The trail of data you leave behind when using the internet (posts, searches, app permissions).' },
];

export const TerminologyPage: React.FC = () => {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggle = (term: string) => {
    setFlipped((prev) => ({ ...prev, [term]: !prev[term] }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="purple" className="mb-2">Interactive Flashcards</Badge>
          <h1 className="font-heading text-3xl font-bold text-[#F8FAFC]">
            Cybersecurity Terminology Explorer
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Click any card to flip between the term and its plain-language definition.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => setFlipped({})}>
          <RotateCw className="h-4 w-4" /> Reset All Cards
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TERMS.map((item) => {
          const isFlipped = !!flipped[item.term];
          return (
            <Card
              key={item.term}
              hover
              onClick={() => toggle(item.term)}
              className="min-h-40 flex flex-col justify-between p-5"
            >
              <div className="flex items-center justify-between">
                <BookOpen className="h-4 w-4 text-[#22D3EE]" />
                <span className="text-[11px] text-[#94A3B8]">
                  {isFlipped ? 'Definition' : 'Click to flip'}
                </span>
              </div>
              {isFlipped ? (
                <p className="text-xs text-slate-200 leading-relaxed my-3">{item.def}</p>
              ) : (
                <h2 className="font-heading text-lg font-bold text-[#F8FAFC] my-3">{item.term}</h2>
              )}
              <span className="text-[11px] text-[#3B82F6]">
                {isFlipped ? 'Tap to show term' : 'Tap to reveal definition'}
              </span>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
