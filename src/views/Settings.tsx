/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Settings, 
  User, 
  Shield, 
  Bell, 
  Globe, 
  Database, 
  Users, 
  ChevronRight,
  Camera,
  Check
} from 'lucide-react';

export default function SettingsView() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
          <Settings size={32} className="text-blue-600" />
          System Preferences
        </h2>
        <p className="text-gray-500 mt-1">Configure your workspace, security, and integration parameters.</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          {[
            { id: 'profile', label: 'My Profile', icon: User, desc: 'Personal info & avatar' },
            { id: 'security', label: 'Security', icon: Shield, desc: 'Login & multi-factor' },
            { id: 'notifications', label: 'Alert Settings', icon: Bell, desc: 'Email & push configs' },
            { id: 'workspace', label: 'Workspace', icon: Globe, desc: 'Branding & locales' },
            { id: 'integrations', label: 'Connections', icon: Database, desc: 'ATS & Slack sync' },
            { id: 'team', label: 'Team Roles', icon: Users, desc: 'Access control & perms' },
          ].map((item, i) => (
            <button 
              key={item.id} 
              className={`p-5 rounded-2xl flex items-center gap-4 transition-all group text-left border-2 ${
                i === 0 ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' : 'bg-white/60 border-transparent hover:bg-white hover:border-blue-100 text-gray-600'
              }`}
            >
              <div className={`p-2.5 rounded-xl ${i === 0 ? 'bg-white/20' : 'bg-blue-50 text-blue-600'}`}>
                <item.icon size={22} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm tracking-tight">{item.label}</h4>
                <p className={`text-[10px] uppercase font-bold tracking-widest ${i === 0 ? 'text-blue-100' : 'text-gray-400'}`}>{item.desc}</p>
              </div>
              <ChevronRight size={18} className={i === 0 ? 'text-white/50' : 'text-gray-300 group-hover:text-blue-600'} />
            </button>
          ))}
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <div className="glass-card rounded-3xl p-8 bg-white/80">
            <h3 className="text-xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-4">Personal Profile</h3>
            
            <div className="flex items-center gap-8 mb-10 p-4 rounded-2xl bg-gray-50/50">
              <div className="relative group">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARvf8XuhfVn1M6zDxNXxcyf_UiMOok80QNHnjGIvSBheDWlXUzmNgpEoFWMrwrfLj-_IlpD7byTwH0xukMgXk4Q7qcirzd5cH0CKsld0GuENJez3X3OP-kd_kpCWsFf2gY2y_qsF0ckbF5Rl9lxF7anAg-ToT0VF4INiX6TVwZO7OVklT4vsYMq7edCo2QheWcBuuj8YEmnyA9Hgs5GcPTGWikx0CMMPsVEqG7qGFA4rZWn_r9OsRhYcW9s9V3YTCamL0eLY1nNbLU" 
                  alt="" 
                  className="w-24 h-24 rounded-3xl object-cover ring-4 ring-white shadow-xl"
                />
                <button className="absolute bottom-[-10px] right-[-10px] p-2 bg-blue-600 text-white rounded-xl shadow-lg border-2 border-white hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Alex Thompson</h4>
                <p className="text-sm text-gray-500">Hiring Director • TalentFlow Org</p>
                <div className="mt-3 flex gap-2">
                  <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 uppercase tracking-widest"><Check size={10} /> Account Verified</span>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Full Name</label>
                  <input type="text" defaultValue="Alex Thompson" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Legal Surname</label>
                  <input type="text" defaultValue="Thompson" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Primary Contact Email</label>
                <input type="email" defaultValue="alex.t@talentflow.com" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Biography / Professional Tagline</label>
                <textarea rows={3} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none resize-none" defaultValue="Building the next generation of engineering teams at TalentFlow. Passionate about system architecture and culture-first hiring."></textarea>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
                <button className="px-6 py-3 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-all">Cancel Changes</button>
                <button className="px-8 py-3 text-sm font-bold bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:brightness-110 transition-all active:scale-95">Save Preferences</button>
              </div>
            </form>
          </div>

          <div className="glass-card rounded-3xl p-8 bg-red-50/10 border-red-100/50">
            <h3 className="text-lg font-bold text-red-900 mb-2">Danger Zone</h3>
            <p className="text-xs text-red-700/60 leading-relaxed mb-6">
              Deleting your account is permanent. All candidate data, feedback logs, and analytics will be permanently purged from our secure servers.
            </p>
            <button className="px-6 py-2.5 bg-white border border-red-200 text-red-600 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-red-50 transition-all">Request Deletion</button>
          </div>
        </div>
      </div>
    </div>
  );
}
