/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './lib/AuthContext';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { LessonPlanGenerator } from './pages/LessonPlanGenerator';
import { TaskGenerator } from './pages/TaskGenerator';
import { PromptBuilder } from './pages/PromptBuilder';
import { PromptLibrary } from './pages/PromptLibrary';
import { Theory } from './pages/Theory';
import { PracticalTasks } from './pages/PracticalTasks';
import { MyDocuments } from './pages/MyDocuments';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { AdminRoute } from './components/AdminRoute';
import { AdminUsers } from './pages/AdminUsers';
import { AILab } from './pages/AILab';

export default function App() {
  useEffect(() => {
    // 1. Theme (Dark Mode)
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // 2. Font size
    const savedFontSize = localStorage.getItem('fontSize') || 'medium';
    if (savedFontSize === 'small') {
      document.documentElement.style.fontSize = '14px';
    } else if (savedFontSize === 'large') {
      document.documentElement.style.fontSize = '18px';
    } else {
      document.documentElement.style.fontSize = '16px';
    }
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/generator" element={<LessonPlanGenerator />} />
            <Route path="/task-generator" element={<TaskGenerator />} />
            <Route path="/prompt-builder" element={<PromptBuilder />} />
            <Route path="/prompt-library" element={<PromptLibrary />} />
            <Route path="/theory" element={<Theory />} />
            <Route path="/practice" element={<PracticalTasks />} />
            <Route path="/documents" element={<MyDocuments />} />
            <Route path="/ai-lab" element={<AILab />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />

            {/* Admin Only Routes */}
            <Route element={<AdminRoute />}>
              <Route path="/admin/users" element={<AdminUsers />} />
            </Route>
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

