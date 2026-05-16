/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  FileText, 
  Upload, 
  Search, 
  Filter, 
  ChevronRight, 
  ExternalLink, 
  Download,
  AlertCircle,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

const recentResumes = [
  { id: '1', candidate: 'Michael Scott', role: 'Regional Manager', date: 'Oct 12, 2023', score: 92, status: 'Parsed' },
  { id: '2', candidate: 'Dwight Schrute', role: 'Sales Lead', date: 'Oct 11, 2023', score: 78, status: 'Parsed' },
  { id: '3', candidate: 'Jim Halpert', role: 'Sr Sales Rep', date: 'Oct 10, 2023', score: 85, status: 'Review Needed' },
  { id: '4', candidate: 'Pam Beesly', role: 'Office Admin', date: 'Oct 09, 2023', score: 88, status: 'Parsed' },
];

export default function ResumeManagement() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Resume Management</h2>
          <p className="text-gray-500 mt-1">Smart parsing and indexing of candidate applications</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
            <Download size={20} />
            Bulk Export
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
            <Upload size={20} />
            Upload New
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
          <div className="glass-card rounded-2xl p-1 bg-gradient-to-br from-blue-600 to-indigo-600">
            <div className="bg-white/95 backdrop-blur-md rounded-[14px] p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">AI Resume Parser</h3>
                  <p className="text-gray-500">Upload documents to automatically extract skills, experience, and contact info.</p>
                </div>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl ring-4 ring-blue-50">
                  <Zap size={24} fill="currentColor" />
                </div>
              </div>
              
              <div className="border-2 border-dashed border-blue-200 rounded-3xl p-12 flex flex-col items-center justify-center bg-blue-50/20 hover:bg-blue-50/40 transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                  <Upload size={32} />
                </div>
                <h4 className="text-lg font-bold text-gray-900">Drop resumes anywhere to upload</h4>
                <p className="text-sm text-gray-500 mt-2">Support for PDF, DOCX, and TXT (Max 25MB each)</p>
                <div className="mt-6 flex gap-2">
                  <span className="px-3 py-1 bg-white border border-blue-100 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest">OCR Supported</span>
                  <span className="px-3 py-1 bg-white border border-blue-100 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest">Multi-language</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white/50">
              <h3 className="font-bold text-gray-900">Recent Uploads</h3>
              <div className="flex gap-4">
                <div className="relative group">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600" />
                  <input type="text" placeholder="Search resumes..." className="pl-9 pr-4 py-2 bg-gray-50/50 border border-gray-100 rounded-lg text-xs font-semibold focus:bg-white focus:ring-4 focus:ring-blue-50/50 outline-none w-48 transition-all" />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    {['Candidate Name', 'Designation', 'Upload Date', 'AI Match', 'Status', 'Action'].map((h, i) => (
                      <th key={h} className={`px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest ${i === 5 ? 'text-right' : ''}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentResumes.map((item) => (
                    <tr key={item.id} className="hover:bg-blue-50/30 transition-all cursor-pointer group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                            <FileText size={18} />
                          </div>
                          <span className="text-sm font-bold text-gray-900">{item.candidate}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600 font-medium">{item.role}</span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500 font-bold">{item.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold">{item.score}%</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                          item.status === 'Parsed' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                          <ExternalLink size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Filter className="text-blue-600" size={20} />
              Advanced Filters
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Skills & Tags</label>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'Node.js', 'Figma', 'AWS', 'Python', 'Docker'].map(tag => (
                    <button key={tag} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs font-semibold text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all cursor-pointer">
                      {tag}
                    </button>
                  ))}
                  <button className="px-3 py-1 bg-white border border-dashed border-gray-200 rounded-full text-xs font-bold text-gray-400 hover:border-blue-300 transition-all">
                    + Add More
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Experience Range</label>
                <div className="flex items-center gap-3">
                  <input type="number" placeholder="Min" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
                  <span className="text-gray-300">—</span>
                  <input type="number" placeholder="Max" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Match Threshold</label>
                <input type="range" className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                <div className="flex justify-between text-[10px] font-bold text-gray-400">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>

              <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:brightness-125 transition-all active:scale-95">
                Apply Search Filters
              </button>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 bg-amber-50/30 border-amber-100">
            <div className="flex gap-3">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg h-fit">
                <AlertCircle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-amber-900">Review Required</h4>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  3 resumes could not be fully parsed due to complex formatting. Manual verification is recommended.
                </p>
                <button className="text-amber-600 text-xs font-bold mt-4 flex items-center gap-1 hover:gap-2 transition-all">
                  Start Manual Review <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
