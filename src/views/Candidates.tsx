/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Trash2, 
  Edit3, 
  Eye, 
  Download,
  Mail,
  Linkedin,
  MapPin
} from 'lucide-react';

const candidates = [
  { id: '1', name: 'Jonathan Reeves', role: 'Full Stack Engineer', exp: '5 Years', location: 'New York, USA', status: 'In Review', score: 85, email: 'j.reeves@example.com' },
  { id: '2', name: 'Angela Martinez', role: 'Lead UI/UX Designer', exp: '8 Years', location: 'Barcelona, Spain', status: 'Hired', score: 92, email: 'angela.m@design.com' },
  { id: '3', name: 'Samuel L. Jackson', role: 'Sr. Backend Dev', exp: '12 Years', location: 'London, UK', status: 'Interviewing', score: 78, email: 'sam.l@backend.net' },
  { id: '4', name: 'Emily Blunt', role: 'DevOps Specialist', exp: '4 Years', location: 'Toronto, Canada', status: 'Rejected', score: 45, email: 'eblunt@tech.co' },
  { id: '5', name: 'Oscar Isaac', role: 'Product Manager', exp: '6 Years', location: 'Austin, USA', status: 'In Review', score: 88, email: 'oscar.is@product.com' },
];

export default function Candidates() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Candidate Database</h2>
          <p className="text-gray-500 mt-1">Manage and track all applicants across departments</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
          <Download size={20} />
          Export Data
        </button>
      </div>

      <div className="glass-card rounded-2xl p-6 bg-white/70">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, role, or skills..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-sm outline-none"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm bg-white hover:bg-gray-50 transition-all">
              <Filter size={18} />
              Filter
            </button>
            <select className="px-5 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm bg-white hover:bg-gray-50 transition-all outline-none">
              <option>Status: All</option>
              <option>Hired</option>
              <option>In Review</option>
              <option>Interviewing</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                {['Candidate', 'Experience', 'Location', 'Match Score', 'Status', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {candidates.map((cand) => (
                <tr key={cand.id} className="hover:bg-blue-50/20 transition-all group cursor-pointer">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm ring-4 ring-blue-50">
                        {cand.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{cand.name}</p>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">{cand.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-gray-600 font-semibold">{cand.exp}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={14} />
                      <span className="text-sm font-medium">{cand.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${cand.score > 80 ? 'bg-emerald-500' : cand.score > 60 ? 'bg-blue-500' : 'bg-red-500'}`} 
                          style={{ width: `${cand.score}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-gray-700">{cand.score}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      cand.status === 'Hired' ? 'bg-emerald-50 text-emerald-600' :
                      cand.status === 'In Review' ? 'bg-blue-50 text-blue-600' :
                      cand.status === 'Interviewing' ? 'bg-purple-50 text-purple-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {cand.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View Profile">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-all" title="Contact">
                        <Mail size={18} />
                      </button>
                      <button className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
