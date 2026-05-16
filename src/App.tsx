/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Dashboard from './views/Dashboard';
import Schedule from './views/Schedule';
import Candidates from './views/Candidates';
import ResumeManagement from './views/ResumeManagement';
import Feedback from './views/Feedback';
import Analytics from './views/Analytics';
import SelectedCandidates from './views/SelectedCandidates';
import RejectedCandidates from './views/RejectedCandidates';
import JoiningManagement from './views/JoiningManagement';
import EmployeeRecords from './views/EmployeeRecords';
import Notifications from './views/Notifications';
import SettingsView from './views/Settings';

// Placeholder views for now
const ViewPlaceholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-[calc(100vh-160px)]">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="text-gray-500 mt-2">This screen is under development.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface">
        <Sidebar />
        <div className="main-content-offset min-h-screen flex flex-col">
          <TopBar />
          <main className="pt-24 px-10 pb-10 flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/candidates" element={<Candidates />} />
              <Route path="/resumes" element={<ResumeManagement />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/selected" element={<SelectedCandidates />} />
              <Route path="/rejected" element={<RejectedCandidates />} />
              <Route path="/joining" element={<JoiningManagement />} />
              <Route path="/employees" element={<EmployeeRecords />} />
              <Route path="/reports" element={<Analytics />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<SettingsView />} />
            </Routes>
          </main>
        </div>

        {/* Background Decorations */}
        <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      </div>
    </BrowserRouter>
  );
}
