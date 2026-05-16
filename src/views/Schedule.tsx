/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  Phone, 
  Building2, 
  Plus, 
  Filter, 
  Download, 
  MoreVertical,
  UploadCloud
} from 'lucide-react';
import { motion } from 'motion/react';

const schedule = [
  { 
    candidate: 'Alex Rivera', 
    role: 'UX Architect', 
    interviewer: 'Michael Scott', 
    type: 'Virtual', 
    icon: Video, 
    time: 'Oct 14, 10:00 AM', 
    status: 'Confirmed', 
    initials: 'AR',
    color: 'bg-indigo-100 text-indigo-700'
  },
  { 
    candidate: 'Sarah Chen', 
    role: 'Lead Backend', 
    interviewer: 'Pam Beesly', 
    type: 'Phone', 
    icon: Phone, 
    time: 'Oct 14, 02:30 PM', 
    status: 'Tentative', 
    initials: 'SC',
    color: 'bg-emerald-100 text-emerald-700'
  },
  { 
    candidate: 'Brian Kim', 
    role: 'DevOps Eng.', 
    interviewer: 'Jim Halpert', 
    type: 'On-Site', 
    icon: Building2, 
    time: 'Oct 15, 11:15 AM', 
    status: 'Rescheduled', 
    initials: 'BK',
    color: 'bg-blue-100 text-blue-700'
  },
];

export default function Schedule() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Interview Scheduling</h2>
          <p className="text-gray-500 mt-1">Manage and coordinate candidate evaluations</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
          <Plus size={20} />
          Add Interview
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">October 2023</h3>
              <div className="flex gap-2">
                <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors pointer-events-none">
                  <ChevronLeft size={18} />
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors pointer-events-none">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 text-center mb-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                <button 
                  key={day}
                  className={`p-2.5 text-sm font-semibold rounded-xl transition-all ${
                    day === 14 ? 'bg-blue-600 text-white shadow-md' : 
                    day === 5 ? 'bg-blue-50 text-blue-600 font-bold' :
                    'hover:bg-blue-50/50 text-gray-700'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-5">Today's Focus</h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-xl bg-indigo-50/50 border-l-4 border-indigo-600">
                <div className="flex flex-col items-center justify-center border-r border-indigo-100 pr-4">
                  <span className="text-sm font-bold text-indigo-600">10:00</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">AM</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Alex Rivera</p>
                  <p className="text-xs text-gray-500 font-medium">Senior UX Designer</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-blue-50/50 border-l-4 border-blue-600">
                <div className="flex flex-col items-center justify-center border-r border-blue-100 pr-4">
                  <span className="text-sm font-bold text-blue-600">02:30</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">PM</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Sarah Chen</p>
                  <p className="text-xs text-gray-500 font-medium">Backend Lead</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <section className="glass-card rounded-2xl overflow-hidden">
            <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">New Interview Setup</h3>
              <span className="text-blue-600 font-bold text-[10px] uppercase tracking-widest">Step 1 of 2</span>
            </div>
            <form className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Interview Type</label>
                <select className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none">
                  <option>Virtual Meeting (Google Meet)</option>
                  <option>Telephonic Screening</option>
                  <option>In-Person / Physical</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Date & Time</label>
                <input type="datetime-local" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Assigned Interviewer</label>
                <select className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none">
                  <option>Michael Scott (CTO)</option>
                  <option>Dwight Schrute (Head of Sales)</option>
                  <option>Pam Beesly (Design Manager)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Meeting Link / Room</label>
                <input type="text" placeholder="https://meet.google.com/..." className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none" />
              </div>
              
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Resume & Portfolio</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-10 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 hover:border-blue-300 transition-all cursor-pointer group">
                  <UploadCloud className="text-gray-300 group-hover:text-blue-500 transition-colors mb-3" size={40} />
                  <p className="font-bold text-gray-600">Drop resume here or click to browse</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOCX up to 10MB</p>
                </div>
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-2">
                <button type="button" className="px-6 py-3 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-all">Clear Form</button>
                <button type="submit" className="px-8 py-3 text-sm font-bold bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:brightness-110 active:scale-95 transition-all">Schedule Slot</button>
              </div>
            </form>
          </section>

          <section className="glass-card rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white/50">
              <h3 className="font-bold text-gray-900">Scheduled Slots</h3>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-all"><Filter size={18} /></button>
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-all"><Download size={18} /></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    {['Candidate', 'Interviewer', 'Type', 'Date/Time', 'Status', 'Actions'].map((h, i) => (
                      <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {schedule.map((item, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 transition-colors group cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center font-bold text-xs`}>{item.initials}</div>
                          <div>
                            <p className="text-sm font-bold text-gray-900 leading-tight">{item.candidate}</p>
                            <p className="text-[11px] text-gray-400 font-medium">{item.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600 font-medium">{item.interviewer}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-500">
                          <item.icon size={16} />
                          <span className="text-sm font-medium">{item.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{item.time}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' :
                          item.status === 'Tentative' ? 'bg-gray-100 text-gray-500' :
                          'bg-red-50 text-red-600'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
