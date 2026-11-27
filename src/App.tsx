import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './translations/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
            {/* Permanent Left Sidebar (and mobile drawer) */}
            <Sidebar />

            {/* Main Content Area (offset by sidebar width on desktop) */}
            <div className="lg:pl-72 flex-1 flex flex-col justify-between min-h-screen w-full overflow-x-hidden">
              <main className="flex-grow p-3 sm:p-5 lg:p-6 max-w-[1400px] w-full mx-auto">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projets" element={<ProjectsPage />} />
                  <Route path="/projets/:id" element={<ProjectDetailPage />} />
                  <Route path="/project/:id" element={<ProjectDetailPage />} />
                  <Route path="/stages" element={<ExperiencePage />} />
                  <Route path="/experiences" element={<ExperiencePage />} />
                  <Route path="/parcours" element={<AboutPage />} />
                  <Route path="/a-propos" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>

              {/* Integrated Bottom Bar */}
              <div className="px-3 sm:px-5 lg:px-6 max-w-[1400px] w-full mx-auto">
                <Footer />
              </div>
            </div>
          </div>
        </HashRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
