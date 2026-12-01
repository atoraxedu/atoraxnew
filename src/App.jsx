import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const AgenticGenAiPage = lazy(() => import('./pages/AgenticGenAiPage'));
const AiEngineeringPage = lazy(() => import('./pages/AiEngineeringPage'));
const AiForwardDeployedEngineerCoursePage = lazy(() => import('./pages/AiForwardDeployedEngineerCoursePage'));
const AiFullStackPage = lazy(() => import('./pages/AiFullStackPage'));
const AiPracticeLabsPage = lazy(() => import('./pages/AiPracticeLabsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CybersecurityPage = lazy(() => import('./pages/CybersecurityPage'));
const DataAnalytics4mPage = lazy(() => import('./pages/DataAnalytics4mPage'));
const DataScience4mPage = lazy(() => import('./pages/DataScience4mPage'));
const DevopsCoursePage = lazy(() => import('./pages/DevopsCoursePage'));
const DigitalMarketing4mPage = lazy(() => import('./pages/DigitalMarketing4mPage'));
const EnterprisePage = lazy(() => import('./pages/EnterprisePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ReviewPage = lazy(() => import('./pages/ReviewPage'));
const SoftwareDevelopmentPage = lazy(() => import('./pages/SoftwareDevelopmentPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const LegacyPortalApp = lazy(() => import('./LegacyPortalApp'));

const queryClient = new QueryClient();

function GlobalSpaLinkInterceptor() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    };
    if (!tryScroll()) {
      const t = setTimeout(tryScroll, 150);
      return () => clearTimeout(t);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    window.__atoraxNavigate = navigate;
    const onDocClick = (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      e.preventDefault();
      document.querySelectorAll('.atorax-dropdown.open, .atorax-drawer-backdrop.open').forEach((el) => el.classList.remove('open'));
      const clean = href === 'index.html' || href === '/index.html' ? '/' : '/' + href.replace(/^\//, '').replace(/\.html$/, '');
      navigate(clean);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [navigate]);

  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <GlobalSpaLinkInterceptor />
        <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', color: '#0f172a' }}>Loading Atorax...</div>}>
          <Routes>
            {/* New Redesigned Public UI Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about.html" element={<AboutPage />} />
            <Route path="/AboutUs" element={<AboutPage />} />
            <Route path="/agentic-gen-ai" element={<AgenticGenAiPage />} />
            <Route path="/agentic-gen-ai.html" element={<AgenticGenAiPage />} />
            <Route path="/AgenticAndGenAI" element={<AgenticGenAiPage />} />
            <Route path="/ai-engineering" element={<AiEngineeringPage />} />
            <Route path="/ai-engineering.html" element={<AiEngineeringPage />} />
            <Route path="/AIEngineering" element={<AiEngineeringPage />} />
            <Route path="/ai-forward-deployed-engineer-course" element={<AiForwardDeployedEngineerCoursePage />} />
            <Route path="/ai-forward-deployed-engineer-course.html" element={<AiForwardDeployedEngineerCoursePage />} />
            <Route path="/ai-full-stack" element={<AiFullStackPage />} />
            <Route path="/ai-full-stack.html" element={<AiFullStackPage />} />
            <Route path="/AIFullStack" element={<AiFullStackPage />} />
            <Route path="/ai-practice-labs" element={<AiPracticeLabsPage />} />
            <Route path="/ai-practice-labs.html" element={<AiPracticeLabsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog.html" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact.html" element={<ContactPage />} />
            <Route path="/ContactUs" element={<ContactPage />} />
            <Route path="/cybersecurity" element={<CybersecurityPage />} />
            <Route path="/cybersecurity.html" element={<CybersecurityPage />} />
            <Route path="/Cybersecurity" element={<CybersecurityPage />} />
            <Route path="/data-analytics-4m" element={<DataAnalytics4mPage />} />
            <Route path="/data-analytics-4m.html" element={<DataAnalytics4mPage />} />
            <Route path="/DataAnalytics" element={<DataAnalytics4mPage />} />
            <Route path="/data-science-4m" element={<DataScience4mPage />} />
            <Route path="/data-science-4m.html" element={<DataScience4mPage />} />
            <Route path="/DataScience" element={<DataScience4mPage />} />
            <Route path="/devops-course" element={<DevopsCoursePage />} />
            <Route path="/devops-course.html" element={<DevopsCoursePage />} />
            <Route path="/digital-marketing-4m" element={<DigitalMarketing4mPage />} />
            <Route path="/digital-marketing-4m.html" element={<DigitalMarketing4mPage />} />
            <Route path="/DigitalMarketing" element={<DigitalMarketing4mPage />} />
            <Route path="/enterprise" element={<EnterprisePage />} />
            <Route path="/enterprise.html" element={<EnterprisePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/privacy.html" element={<PrivacyPage />} />
            <Route path="/Privacy" element={<PrivacyPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/review.html" element={<ReviewPage />} />
            <Route path="/Alumni" element={<ReviewPage />} />
            <Route path="/software-development" element={<SoftwareDevelopmentPage />} />
            <Route path="/software-development.html" element={<SoftwareDevelopmentPage />} />
            <Route path="/SoftwareDeveloper" element={<SoftwareDevelopmentPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/terms.html" element={<TermsPage />} />
            <Route path="/Terms" element={<TermsPage />} />

            {/* All Admin, BDA/AdvTeam, Operation, HR, PC, Interviewer, Student LMS & Auth Portals */}
            <Route path="/*" element={<LegacyPortalApp />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
