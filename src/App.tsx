import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Chatbot } from './pages/Chatbot';
import { CodeReviewer } from './pages/CodeReviewer';
import { READMEGenerator } from './pages/READMEGenerator';
import { BugFixer } from './pages/BugFixer';
import { DSAHelper } from './pages/DSAHelper';
import { RegexGenerator } from './pages/RegexGenerator';
import { SQLGenerator } from './pages/SQLGenerator';
import { NotesSummarizer } from './pages/NotesSummarizer';
import { Settings } from './pages/Settings';
import { useAppStore } from './store/appStore';
import './styles/globals.css';

export const App: React.FC = () => {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/code-reviewer" element={<CodeReviewer />} />
          <Route path="/readme-generator" element={<READMEGenerator />} />
          <Route path="/bug-fixer" element={<BugFixer />} />
          <Route path="/dsa-helper" element={<DSAHelper />} />
          <Route path="/regex-generator" element={<RegexGenerator />} />
          <Route path="/sql-generator" element={<SQLGenerator />} />
          <Route path="/notes-summarizer" element={<NotesSummarizer />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
