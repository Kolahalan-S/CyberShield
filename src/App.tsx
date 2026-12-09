import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CyberShieldProvider } from './context/CyberShieldContext';
import { PageLayout } from './components/layout/PageLayout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { DashboardPage } from './pages/DashboardPage';
import { PhishingSimulatorPage } from './pages/PhishingSimulatorPage';
import { ScamChallengePage } from './pages/ScamChallengePage';
import { PasswordAnalyzerPage } from './pages/PasswordAnalyzerPage';
import { DigitalFootprintPage } from './pages/DigitalFootprintPage';
import { CyberbullyingPage } from './pages/CyberbullyingPage';
import { PrivacyAssessmentPage } from './pages/PrivacyAssessmentPage';
import { FakeWebsitePage } from './pages/extras/FakeWebsitePage';
import { SocialPrivacyPage } from './pages/extras/SocialPrivacyPage';
import { SafeBrowsingPage } from './pages/extras/SafeBrowsingPage';
import { TerminologyPage } from './pages/extras/TerminologyPage';
import { ReportingGuidePage } from './pages/extras/ReportingGuidePage';

export function App() {
  return (
    <CyberShieldProvider>
      <BrowserRouter>
        <PageLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/fake-websites" element={<FakeWebsitePage />} />
            <Route path="/learn/social-privacy" element={<SocialPrivacyPage />} />
            <Route path="/learn/safe-browsing" element={<SafeBrowsingPage />} />
            <Route path="/learn/terminology" element={<TerminologyPage />} />
            <Route path="/learn/reporting-guide" element={<ReportingGuidePage />} />
            <Route path="/phishing" element={<PhishingSimulatorPage />} />
            <Route path="/scam-challenge" element={<ScamChallengePage />} />
            <Route path="/password" element={<PasswordAnalyzerPage />} />
            <Route path="/digital-footprint" element={<DigitalFootprintPage />} />
            <Route path="/cyberbullying" element={<CyberbullyingPage />} />
            <Route path="/privacy-assessment" element={<PrivacyAssessmentPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageLayout>
      </BrowserRouter>
    </CyberShieldProvider>
  );
}

export default App;
