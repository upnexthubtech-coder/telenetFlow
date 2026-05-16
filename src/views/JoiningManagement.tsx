/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Handshake, 
  Calendar, 
  MapPin, 
  Ship, 
  Building2, 
  Plane, 
  CheckCircle,
  Search,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';

const joiningCandidates = [
  { 
    id: '1', 
    name: 'Angela Martinez', 
    role: 'Lead UI/UX Designer', 
    joiningDate: 'Nov 01, 2023', 
    location: 'Barcelona Office', 
    status: 'In Progress', 
    tasks: { equipment: true, documentation: true, account: false, travel: null },
    icon: Building2
  },
  { 
    id: '2', 
    name: 'Samuel L. Jackson', 
    role: 'Sr. Backend Dev', 
    joiningDate: 'Nov 05, 2023', 
    location: 'Remote (UK)', 
    status: 'Planned', 
    tasks: { equipment: false, documentation: true, account: false, travel: false },
    icon: Ship
  },
  { 
    id: '3', 
    name: 'Michael Chen', 
    role: 'Product Manager', 
    joiningDate: 'Oct 25, 2023', 
    location: 'NYC HQ', 
    status: 'Final Stages', 
    tasks: { equipment: true, documentation: true, account: true, travel: true },
    icon: Plane
  },
];

export default function JoiningManagement() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Joining Pipeline</h2>
          <p className="text-gray-500 mt-1">Coordinate logistics, onboarding tasks, and equipment provisioning.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
          <Plus size={20} />
          New Onboarding
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {joiningCandidates.map((cand, idx) => (
            <motion.div 
              key={cand.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition-shadow border-l-8 border-blue-600"
            >
              <div className="flex-1 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg ring-4 ring-blue-50">
                    {cand.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 tracking-tight">{cand.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">{cand.role}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <div className="flex items-center gap-1.5"><Calendar size={14} className="text-blue-600" /> {cand.joiningDate}</div>
                  <div className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-600" /> {cand.location}</div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] font-bold uppercase tracking-widest">{cand.status}</span>
                </div>
              </div>

              <div className="flex-1 w-full md:w-auto">
                <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Onboarding Checklist</h5>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'IT Assets', key: 'equipment' },
                    { label: 'Documentation', key: 'documentation' },
                    { label: 'System Access', key: 'account' },
                    { label: 'Relocation/Travel', key: 'travel' }
                  ].map((task) => (
                    <div key={task.key} className={`flex items-center gap-2 p-2 rounded-xl border ${
                      cand.tasks[task.key] === true ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
                      cand.tasks[task.key] === false ? 'bg-gray-50 border-gray-100 text-gray-400' :
                      'bg-blue-50/30 border-blue-100/50 text-blue-400 opacity-50'
                    }`}>
                      <CheckCircle size={14} className={cand.tasks[task.key] === true ? 'text-emerald-600' : 'text-gray-200'} />
                      <span className="text-[10px] font-bold uppercase truncate">{task.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" />
              Joining Calendar
            </h3>
            <div className="space-y-4">
              {[
                { date: '25 OCT', name: 'Michael Chen', type: 'Flight Arrival', color: 'bg-amber-500' },
                { date: '01 NOV', name: 'Angela Martinez', type: 'Office Welcome', color: 'bg-emerald-500' },
                { date: '05 NOV', name: 'Samuel L. Jackson', type: 'System Setup', color: 'bg-blue-500' },
              ].map((event, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase leading-tight">{event.date.split(' ')[1]}</span>
                    <span className="text-lg font-bold text-gray-900 leading-none">{event.date.split(' ')[0]}</span>
                  </div>
                  <div className="flex-1 p-3 rounded-xl bg-gray-50 border border-gray-100 group-hover:bg-blue-50 transition-colors">
                    <p className="text-xs font-bold text-gray-900">{event.name}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${event.color}`}></span>
                      {event.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-100">
            <h4 className="text-xl font-bold mb-2">Relocation Concierge</h4>
            <p className="text-xs text-blue-100 leading-relaxed mb-6 opacity-90">
              Manage travel bookings, visa assistance, and temporary housing for international hires.
            </p>
            <div className="flex flex-col gap-2">
              <button className="w-full bg-white/20 backdrop-blur-md text-white py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/30 transition-all">Submit Request</button>
              <button className="w-full bg-white text-blue-600 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:brightness-110 shadow-lg transition-all">Track Logistics</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
