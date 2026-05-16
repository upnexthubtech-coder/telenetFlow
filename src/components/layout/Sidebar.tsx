/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FileText, 
  MessageSquare, 
  UserCheck, 
  UserX, 
  Handshake, 
  BadgeCheck, 
  BarChart3, 
  Bell, 
  Settings,
  Rocket
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Calendar, label: 'Interview Schedule', path: '/schedule' },
  { icon: Users, label: 'Candidates', path: '/candidates' },
  { icon: FileText, label: 'Resume Management', path: '/resumes' },
  { icon: MessageSquare, label: 'Interview Feedback', path: '/feedback' },
  { icon: UserCheck, label: 'Selected Candidates', path: '/selected' },
  { icon: UserX, label: 'Rejected Candidates', path: '/rejected' },
  { icon: Handshake, label: 'Joining Management', path: '/joining' },
  { icon: BadgeCheck, label: 'Employee Records', path: '/employees' },
  { icon: BarChart3, label: 'Reports & Analytics', path: '/reports' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full sidebar-width z-50 glass-panel flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 px-4 mb-10">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
          <Rocket size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">TalentFlow</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Executive Portal</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
