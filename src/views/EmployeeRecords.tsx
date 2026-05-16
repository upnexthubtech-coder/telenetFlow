/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BadgeCheck, 
  Search, 
  Filter, 
  Download, 
  UserPlus, 
  MoreVertical,
  Briefcase,
  Calendar,
  Building,
  Mail,
  Linkedin
} from 'lucide-react';

const employees = [
  { id: '1', name: 'Sarah Jenkins', role: 'Senior UI Engineer', dept: 'Engineering', start: 'Oct 20, 2023', location: 'Remote', status: 'On Probation', performance: 'N/A' },
  { id: '2', name: 'John Doe', role: 'Full Stack Developer', dept: 'Engineering', start: 'Jan 15, 2022', location: 'NYC Office', status: 'Permanent', performance: 'Excellent' },
  { id: '3', name: 'Jane Smith', role: 'Product Manager', dept: 'Product Dept.', start: 'Mar 10, 2021', location: 'London Hub', status: 'Permanent', performance: 'Good' },
  { id: '4', name: 'Michael Scott', role: 'Regional Manager', dept: 'Management', start: 'Apr 01, 2013', location: 'Scranton', status: 'Director', performance: 'N/A' },
];

export default function EmployeeRecords() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Human Capital Directory</h2>
          <p className="text-gray-500 mt-1">Central database for all active workforce members.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
          <UserPlus size={20} />
          Add Employee
        </button>
      </div>

      <div className="glass-card rounded-2xl p-6 bg-white/70">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, role, or department..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-sm outline-none"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm bg-white hover:bg-gray-50 transition-all">
              <Filter size={18} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold text-sm bg-white hover:bg-gray-50 transition-all">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                {['Employee', 'Department & Role', 'Joining Statistics', 'Current Status', 'Actions'].map((h, i) => (
                  <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 4 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-blue-50/30 transition-all cursor-pointer group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm ring-4 ring-blue-50">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{emp.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Mail size={12} className="text-gray-400" />
                          <Linkedin size={12} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-50 text-gray-400 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        <Briefcase size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 uppercase tracking-tight">{emp.role}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{emp.dept}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                        <Calendar size={12} /> Joined {emp.start}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                        <Building size={12} /> {emp.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest w-fit shadow-sm border ${
                        emp.status === 'Permanent' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        emp.status === 'On Probation' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-purple-100 text-purple-700 border-purple-200'
                      }`}>
                        {emp.status}
                      </span>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Perf: <span className="text-gray-900">{emp.performance}</span></p>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                      <MoreVertical size={20} />
                    </button>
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
