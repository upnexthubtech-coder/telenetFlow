/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  XCircle, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  MessageCircle,
  AlertOctagon,
  FileX
} from 'lucide-react';

const rejectedCandidates = [
  { id: '1', name: 'Emily Blunt', role: 'DevOps Specialist', reason: 'Technical Gap', date: 'Oct 12, 2023', feedback: 'Lacks experience with multi-cluster Kubernetes environments.', email: 'eblunt@tech.co' },
  { id: '2', name: 'Jack Sparrow', role: 'Security Ops', reason: 'Culture Fit', date: 'Oct 11, 2023', feedback: 'Very individualistic approach, not suitable for team collaboration.', email: 'jack.s@pirate.net' },
  { id: '3', name: 'Severus Snape', role: 'Lab Manager', reason: 'Expectations', date: 'Oct 09, 2023', feedback: 'Salary expectations well above our approved budget for this grade.', email: 's.snape@hogwarts.edu' },
];

export default function RejectedCandidates() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Post-Interview Archives</h2>
          <p className="text-gray-500 mt-1">Record of candidates who didn't proceed further after evaluation.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
            <AlertOctagon size={20} />
            View Blacklisted
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl bg-red-50/20 border-red-100 space-y-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-100 text-red-600">
              <FileX size={24} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Total Rejected</p>
              <h3 className="text-2xl font-bold text-gray-900">48 Candidate(s)</h3>
            </div>
          </div>
          <div className="h-2 w-full bg-red-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 w-[65%]"></div>
          </div>
          <p className="text-xs text-red-600 font-medium italic">High volume in the 'Technical Gap' category this month.</p>
        </div>
        
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-center">
          <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-widest">Rejection Reasons Distribution</h4>
          <div className="flex items-center gap-4">
            <div className="flex-1 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-gray-500">Technical Gap</span>
                <span className="text-gray-900">45%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[45%]"></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold mt-2">
                <span className="text-gray-500">Culture Fit</span>
                <span className="text-gray-900">30%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 w-[30%]"></div>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-gray-500">Salary Exp.</span>
                <span className="text-gray-900">15%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[15%]"></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold mt-2">
                <span className="text-gray-500">Others</span>
                <span className="text-gray-900">10%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gray-400 w-[10%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 bg-white/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search through archives..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-all"><Filter size={18} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                {['Candidate', 'Applied For', 'Rejection Reason', 'Archived Date', 'Feedback Snippet', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {rejectedCandidates.map((cand) => (
                <tr key={cand.id} className="hover:bg-red-50/20 transition-all cursor-pointer group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">
                        {cand.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{cand.name}</p>
                        <p className="text-[11px] text-gray-500 font-medium">{cand.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-gray-600 font-medium">{cand.role}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-bold uppercase">{cand.reason}</span>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-gray-500">{cand.date}</td>
                  <td className="px-6 py-5">
                    <p className="text-[11px] text-gray-500 max-w-xs truncate italic">"{cand.feedback}"</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View Portfolio"><Eye size={18} /></button>
                      <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-all"><MoreVertical size={18} /></button>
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
