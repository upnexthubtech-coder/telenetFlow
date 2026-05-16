/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  CheckCircle2, 
  Search, 
  Filter, 
  MoreVertical, 
  Mail, 
  Download,
  Calendar,
  FileCheck
} from 'lucide-react';

const selectedCandidates = [
  { id: '1', name: 'Angela Martinez', role: 'Lead UI/UX Designer', joined: 'Pending', bonus: '$5,000', startDate: 'Nov 1, 2023', email: 'angela.m@design.com' },
  { id: '2', name: 'Michael Chen', role: 'Product Manager', joined: 'Confirmed', bonus: '$3,500', startDate: 'Oct 25, 2023', email: 'm.chen@product.io' },
  { id: '3', name: 'Sarah Jenkins', role: 'Senior UI Engineer', joined: 'Confirmed', bonus: '$4,000', startDate: 'Oct 20, 2023', email: 'sarah.j@tech.com' },
];

export default function SelectedCandidates() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Hired Talent</h2>
          <p className="text-gray-500 mt-1">Candidates who have successfully cleared all rounds and accepted offers.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={20} />
            Download Offer Letters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Avg. Offer-to-Join', value: '88%', icon: FileCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Total Hires (MTD)', value: '12', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pending Joining', value: '4', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-white/50">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search hired talent..."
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
                {['Candidate', 'Role', 'Joining Date', 'Signing Bonus', 'Status', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {selectedCandidates.map((cand) => (
                <tr key={cand.id} className="hover:bg-emerald-50/20 transition-all cursor-pointer group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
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
                  <td className="px-6 py-5 text-sm text-gray-700 font-semibold">{cand.startDate}</td>
                  <td className="px-6 py-5 text-sm text-emerald-600 font-bold">{cand.bonus}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      cand.joined === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {cand.joined}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Mail size={18} /></button>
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
