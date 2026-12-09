import React, { useState } from 'react';
import { Lock, Eye, MapPin, Tag, MessageSquare, UserCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';

export const SocialPrivacyPage: React.FC = () => {
  const [accountPrivate, setAccountPrivate] = useState(false);
  const [hideLocation, setHideLocation] = useState(false);
  const [reviewTags, setReviewTags] = useState(false);
  const [limitComments, setLimitComments] = useState(false);
  const [hidePhoneEmail, setHidePhoneEmail] = useState(false);

  const score =
    (accountPrivate ? 25 : 0) +
    (hideLocation ? 20 : 0) +
    (reviewTags ? 20 : 0) +
    (limitComments ? 15 : 0) +
    (hidePhoneEmail ? 20 : 0);

  const toggles = [
    {
      label: 'Private Account Visibility',
      desc: 'Only approved followers can see your posts and stories.',
      value: accountPrivate,
      toggle: () => setAccountPrivate((v) => !v),
      icon: <Lock className="h-4 w-4 text-[#22D3EE]" />,
    },
    {
      label: 'Disable Live Location Sharing',
      desc: 'Prevent automatic GPS tagging on photos and check-ins.',
      value: hideLocation,
      toggle: () => setHideLocation((v) => !v),
      icon: <MapPin className="h-4 w-4 text-[#F59E0B]" />,
    },
    {
      label: 'Manual Tag Approval',
      desc: 'Review photos you are tagged in before they appear on your profile.',
      value: reviewTags,
      toggle: () => setReviewTags((v) => !v),
      icon: <Tag className="h-4 w-4 text-[#8B5CF6]" />,
    },
    {
      label: 'Restrict Comments to Followers',
      desc: 'Reduce spam and stranger harassment on your posts.',
      value: limitComments,
      toggle: () => setLimitComments((v) => !v),
      icon: <MessageSquare className="h-4 w-4 text-[#3B82F6]" />,
    },
    {
      label: 'Hide Phone & Email from Public Lookup',
      desc: 'Stop strangers from finding your profile via phone number.',
      value: hidePhoneEmail,
      toggle: () => setHidePhoneEmail((v) => !v),
      icon: <Eye className="h-4 w-4 text-[#22C55E]" />,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Badge variant="blue" className="mb-2">Mock Settings Lab</Badge>
      <h1 className="font-heading text-3xl font-bold text-[#F8FAFC] mb-2">
        Social Media Privacy Simulator
      </h1>
      <p className="text-sm text-[#94A3B8] mb-8">
        Toggle privacy controls on this fictional student account to see how each setting strengthens
        your protection.
      </p>

      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <UserCheck className="h-6 w-6 text-[#22D3EE]" />
            <div>
              <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                Mock Profile Protection
              </h2>
              <p className="text-xs text-[#94A3B8]">
                {score >= 80
                  ? 'Strong privacy configuration!'
                  : 'Enable more controls below to reduce public exposure.'}
              </p>
            </div>
          </div>
          <Badge variant={score >= 80 ? 'green' : 'amber'}>{score}% Protected</Badge>
        </div>
        <ProgressBar value={score} max={100} />
      </Card>

      <div className="space-y-3">
        {toggles.map((item) => (
          <Card key={item.label} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5">{item.icon}</div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-[#F8FAFC]">{item.label}</h3>
                <p className="text-xs text-[#94A3B8]">{item.desc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={item.toggle}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                item.value
                  ? 'bg-[#22C55E] text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {item.value ? 'ON' : 'OFF'}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};
