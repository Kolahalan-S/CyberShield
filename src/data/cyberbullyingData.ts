import type { CyberbullyingScenario } from '../types/cybershield';

export const CYBERBULLYING_SCENARIOS: CyberbullyingScenario[] = [
  {
    id: 'cb-1',
    title: 'Hurtful Comments on a Public Post',
    platform: 'Instagram',
    situation:
      'A classmate leaves mocking comments about your appearance on a photo you posted, and several others start piling on.',
    evidenceTip: 'Take screenshots showing the username, comment text, and timestamp before deleting or blocking.',
    options: [
      {
        id: 'a',
        label: 'Respond aggressively with insults back',
        isRecommended: false,
        consequence: 'Escalates the conflict and may be used against you if screenshots are shared.',
        guidance: 'Stepping back protects your wellbeing. You deserve respect online.',
      },
      {
        id: 'b',
        label: 'Save screenshots, restrict/block the accounts, and report the comments',
        isRecommended: true,
        consequence: 'Preserves evidence while stopping further contact on the platform.',
        guidance: 'This is a safe, empowering first step. Consider talking to a trusted friend or counselor too.',
      },
      {
        id: 'c',
        label: 'Delete your entire social media account immediately without saving anything',
        isRecommended: false,
        consequence: 'Removes your access to evidence if you later need to report repeated harassment.',
        guidance: 'You should not have to disappear online because of someone else’s behavior.',
      },
    ],
  },
  {
    id: 'cb-2',
    title: 'Fake Account Impersonating a Student',
    platform: 'Social Media',
    situation:
      'Someone created a fake profile using your name and photo and is sending embarrassing messages to other students.',
    evidenceTip: 'Copy the fake profile URL, take screenshots of the bio and messages, and note when it appeared.',
    options: [
      {
        id: 'a',
        label: 'Ignore it completely and hope it goes away',
        isRecommended: false,
        consequence: 'The impersonator may continue misleading others in your name.',
        guidance: 'Impersonation is a serious violation—reporting it helps get the account removed.',
      },
      {
        id: 'b',
        label: 'Document the profile URL, report impersonation to the platform, and inform a trusted faculty member/parent',
        isRecommended: true,
        consequence: 'Creates a record, triggers platform review, and gives you real-world support.',
        guidance: 'You do not have to handle impersonation alone. Trusted adults and campus authorities can help.',
      },
    ],
  },
  {
    id: 'cb-3',
    title: 'Sharing Someone’s Photo Without Consent',
    platform: 'College Group Chat',
    situation:
      'Someone in a large student group chat shares an edited, humiliating photo of a peer without their consent.',
    evidenceTip: 'Save the message details and sender info without forwarding the harmful image.',
    options: [
      {
        id: 'a',
        label: 'Forward it to friends to ask what happened',
        isRecommended: false,
        consequence: 'Spreads the non-consensual image further and worsens harm to the target.',
        guidance: 'Never forward or amplify non-consensual images.',
      },
      {
        id: 'b',
        label: 'Do not share it; report to group admins/platform, support your peer, and escalate to campus support',
        isRecommended: true,
        consequence: 'Helps stop the spread and supports the affected student safely.',
        guidance: 'Being an upstander makes digital spaces safer for everyone.',
      },
    ],
  },
  {
    id: 'cb-4',
    title: 'Threatening Private Messages',
    platform: 'Direct Messaging',
    situation:
      'An anonymous account sends threatening messages demanding you comply with their requests or they will spread rumors.',
    evidenceTip: 'Screenshot all messages, profile details, and timestamps immediately.',
    options: [
      {
        id: 'a',
        label: 'Give in to their demands to keep them quiet',
        isRecommended: false,
        consequence: 'Threats and blackmail rarely stop when you comply; they often escalate.',
        guidance: 'This is not your fault. You deserve immediate support and protection.',
      },
      {
        id: 'b',
        label: 'Preserve evidence, block & report, and seek help from a trusted adult or cybercrime.gov.in',
        isRecommended: true,
        consequence: 'Protects your safety and connects you with people who can take action.',
        guidance: 'Always involve a trusted person or official support authority when threats occur.',
      },
    ],
  },
];
