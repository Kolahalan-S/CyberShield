import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, KeyRound, ShieldCheck, AlertCircle, Lock } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';

interface PasswordAnalysis {
  score: number; // 0 to 100
  label: 'Very weak' | 'Weak' | 'Moderate' | 'Strong' | 'Very strong';
  colorClass: string;
  checks: {
    length12Plus: boolean;
    hasUpper: boolean;
    hasLower: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
    noRepeated: boolean;
    noSequential: boolean;
    notCommon: boolean;
  };
  suggestions: string[];
}

const COMMON_WORDS = ['password', '123456', 'qwerty', 'admin', 'letmein', 'welcome', 'india123'];

function analyzePasswordLocally(pwd: string): PasswordAnalysis {
  const hasUpper = /[A-Z]/.test(pwd);
  const hasLower = /[a-z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);
  const hasSymbol = /[^A-Za-z0-9]/.test(pwd);
  const length12Plus = pwd.length >= 12;
  const noRepeated = !/(.)\1{2,}/.test(pwd);
  const noSequential =
    !/(012|123|234|345|456|567|678|789|abc|bcd|cde|def|qwe|asd|zxc)/i.test(pwd);
  const normalized = pwd.toLowerCase().replace(/[@4]/g, 'a').replace(/0/g, 'o').replace(/1/g, 'i');
  const notCommon = !COMMON_WORDS.some((w) => normalized.includes(w));

  let score = 0;
  if (pwd.length >= 8) score += 15;
  if (pwd.length >= 12) score += 20;
  if (pwd.length >= 16) score += 15;
  if (hasUpper) score += 10;
  if (hasLower) score += 10;
  if (hasNumber) score += 10;
  if (hasSymbol) score += 10;
  if (noRepeated && pwd.length > 0) score += 5;
  if (noSequential && pwd.length > 0) score += 5;
  if (!notCommon) score = Math.min(score, 25);

  let label: PasswordAnalysis['label'] = 'Very weak';
  let colorClass = 'bg-[#EF4444]';
  if (score >= 85) {
    label = 'Very strong';
    colorClass = 'bg-[#22C55E]';
  } else if (score >= 65) {
    label = 'Strong';
    colorClass = 'bg-[#22D3EE]';
  } else if (score >= 45) {
    label = 'Moderate';
    colorClass = 'bg-[#F59E0B]';
  } else if (score >= 25) {
    label = 'Weak';
    colorClass = 'bg-[#F97316]';
  }

  const suggestions: string[] = [];
  if (pwd.length < 14) suggestions.push('Use a longer password or passphrase (14+ characters).');
  if (!hasUpper || !hasLower) suggestions.push('Mix uppercase and lowercase letters.');
  if (!hasNumber || !hasSymbol) suggestions.push('Include numbers and special symbols.');
  if (!noRepeated || !noSequential)
    suggestions.push('Avoid repeated characters (aaa) or sequences (123, abc, qwerty).');
  if (!notCommon)
    suggestions.push('Avoid common words or predictable substitutions like "@" for "a".');
  suggestions.push('Never reuse this password across different websites.');
  suggestions.push('Use a reputable password manager and enable multifactor authentication (MFA).');

  return {
    score,
    label,
    colorClass,
    checks: {
      length12Plus,
      hasUpper,
      hasLower,
      hasNumber,
      hasSymbol,
      noRepeated,
      noSequential,
      notCommon,
    },
    suggestions,
  };
}

export const PasswordAnalyzerPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Clear password input when user leaves the page
  useEffect(() => {
    return () => {
      setPassword('');
    };
  }, []);

  const analysis = useMemo(() => analyzePasswordLocally(password), [password]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge variant="blue" className="mb-2">100% Local In-Browser</Badge>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
          Password Strength Analyzer
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-2xl">
          Test how password length, character variety, and patterns affect strength. All analysis
          runs locally in your browser—nothing is stored, logged, or sent anywhere.
        </p>
      </div>

      <Card className="p-6 mb-8">
        <label htmlFor="password-input" className="block text-sm font-semibold text-[#F8FAFC] mb-2">
          Enter a sample password or passphrase to test
        </label>
        <div className="relative">
          <input
            id="password-input"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Try typing a passphrase like: Purple-Mango-River-42!"
            autoComplete="off"
            className="w-full rounded-xl bg-[#0B1220] border border-slate-700 px-4 py-3 pr-12 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#3B82F6] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC] p-1 cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#94A3B8]">
              Length: <strong className="text-[#F8FAFC]">{password.length} characters</strong>
            </span>
            <span className="font-semibold text-[#F8FAFC]">
              Strength: {password.length === 0 ? 'Waiting for input' : analysis.label}
            </span>
          </div>
          <ProgressBar
            value={password.length === 0 ? 0 : analysis.score}
            max={100}
            colorClass={analysis.colorClass}
          />
        </div>

        {password.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-slate-800">
            <div>
              <h2 className="font-heading text-sm font-semibold text-[#F8FAFC] mb-3">
                Pattern & Complexity Checks
              </h2>
              <ul className="space-y-2 text-xs">
                {[
                  ['12+ characters', analysis.checks.length12Plus],
                  ['Uppercase & lowercase letters', analysis.checks.hasUpper && analysis.checks.hasLower],
                  ['Numbers & symbols', analysis.checks.hasNumber && analysis.checks.hasSymbol],
                  ['No repeated characters (aaa)', analysis.checks.noRepeated],
                  ['No sequential patterns (123, abc)', analysis.checks.noSequential],
                  ['Not a common password pattern', analysis.checks.notCommon],
                ].map(([label, ok]) => (
                  <li key={label as string} className="flex items-center gap-2">
                    {ok ? (
                      <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-[#F59E0B]" />
                    )}
                    <span className={ok ? 'text-slate-200' : 'text-[#94A3B8]'}>
                      {label as string}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-sm font-semibold text-[#F8FAFC] mb-3">
                Educational Suggestions
              </h2>
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                {analysis.suggestions.map((sug, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#22D3EE]">•</span>
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <p className="mt-5 text-[11px] text-[#94A3B8] border-t border-slate-800/80 pt-3">
          Security Note: No password is ever guaranteed 100% unbreakable, and we do not display
          misleading exact cracking-time estimates. Always combine strong unique passwords with MFA.
        </p>
      </Card>

      {/* Password Safety Learning Section */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card className="p-5">
          <KeyRound className="h-5 w-5 text-[#22D3EE] mb-2" />
          <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">Use Passphrases</h3>
          <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
            Combine 4+ unrelated words with symbols (e.g., <code>Blue-Bicycle-Mango-84!</code>).
            They are easy to remember and much harder to guess.
          </p>
        </Card>
        <Card className="p-5">
          <AlertCircle className="h-5 w-5 text-[#F59E0B] mb-2" />
          <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">
            Avoid Password Reuse
          </h3>
          <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
            If one website suffers a data breach, attackers test that same email and password on
            your banking, college, and social accounts.
          </p>
        </Card>
        <Card className="p-5">
          <Lock className="h-5 w-5 text-[#22C55E] mb-2" />
          <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">
            Enable Multifactor Auth
          </h3>
          <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
            MFA adds a second verification step (authenticator app or security key) so a stolen
            password alone cannot unlock your account.
          </p>
        </Card>
      </div>
    </div>
  );
};
