import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ExternalLink, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#080E1A] text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] text-white">
                <Shield className="h-4 w-4" />
              </div>
              <span className="font-heading text-base font-bold text-[#F8FAFC]">
                Cyber<span className="text-[#22D3EE]">Shield</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              Think Before You Click. Stay Safe Online. An educational cybersecurity awareness
              platform inspired by the Youth Red Cross (YRC) mission of public safety and
              responsible digital citizenship.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[#F8FAFC] mb-3">
              Core Simulators
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/phishing" className="hover:text-[#22D3EE] transition-colors">
                  Phishing Email Simulator
                </Link>
              </li>
              <li>
                <Link to="/scam-challenge" className="hover:text-[#22D3EE] transition-colors">
                  Spot the Scam Game
                </Link>
              </li>
              <li>
                <Link to="/password" className="hover:text-[#22D3EE] transition-colors">
                  Password Strength Analyzer
                </Link>
              </li>
              <li>
                <Link to="/digital-footprint" className="hover:text-[#22D3EE] transition-colors">
                  Digital Footprint Explorer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[#F8FAFC] mb-3">
              Learning Resources
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/learn" className="hover:text-[#22D3EE] transition-colors">
                  All Learning Modules
                </Link>
              </li>
              <li>
                <Link to="/learn/terminology" className="hover:text-[#22D3EE] transition-colors">
                  Terminology Explorer
                </Link>
              </li>
              <li>
                <Link to="/cyberbullying" className="hover:text-[#22D3EE] transition-colors">
                  Cyberbullying Response
                </Link>
              </li>
              <li>
                <Link to="/privacy-assessment" className="hover:text-[#22D3EE] transition-colors">
                  Online Privacy Assessment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-[#F8FAFC] mb-3">
              Official Reporting (India)
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#22D3EE] hover:underline"
                >
                  National Cyber Crime Portal
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#22C55E]" />
                <span>
                  Cyber Fraud Helpline: <strong className="text-[#F8FAFC]">1930</strong>
                </span>
              </li>
              <li>
                <Link to="/learn/reporting-guide" className="hover:text-[#22D3EE] transition-colors">
                  How to Report Cybercrime →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            Educational Disclaimer: All simulations use fictional data. CyberShield never collects
            real passwords or inspects your personal accounts.
          </p>
          <p className="text-slate-500">
            CyberShield — Building a Safer Digital Generation, One Click at a Time.
          </p>
        </div>
      </div>
    </footer>
  );
};
