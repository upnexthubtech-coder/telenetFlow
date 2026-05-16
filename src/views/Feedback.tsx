/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Star, 
  MessageSquare, 
  Send, 
  ThumbsUp, 
  ThumbsDown, 
  MoreHorizontal,
  PlusCircle,
  FileText
} from 'lucide-react';

const feedbackItems = [
  { id: '1', candidate: 'Alice Cooper', role: 'DevOps Lead', date: 'Oct 14, 2023', ratings: 4.5, comments: 'Extremely strong technical background. Handled the architecture session perfectly but showed slight hesitancy on cloud pricing models.', interviewer: 'Sarah Connor', status: 'Recommended' },
  { id: '2', candidate: 'Bob Dylan', role: 'Frontend Architect', date: 'Oct 12, 2023', ratings: 3.8, comments: 'Good React knowledge. Could be more vocal about architectural decisions. Recommended for a second, more focused round.', interviewer: 'Miles Morales', status: 'Neutral' },
  { id: '3', candidate: 'Jack Sparrow', role: 'Security Ops', date: 'Oct 11, 2023', ratings: 2.1, comments: 'Lacked fundamental knowledge of zero-trust architecture. Culture fit is questionable.', interviewer: 'Davy Jones', status: 'Rejected' },
];

export default function InterviewFeedback() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Interview Evaluation</h2>
          <p className="text-gray-500 mt-1">Review feedback and finalize hiring decisions</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
          <PlusCircle size={20} />
          Log Feedback
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {feedbackItems.map((item) => (
          <div key={item.id} className="glass-card rounded-2xl flex flex-col group overflow-hidden border-transparent hover:border-blue-200 transition-all">
            <div className={`h-1.5 w-full ${
              item.status === 'Recommended' ? 'bg-emerald-500' : 
              item.status === 'Neutral' ? 'bg-blue-400' : 'bg-red-400'
            }`}></div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    {item.candidate.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{item.candidate}</h4>
                    <p className="text-[11px] text-gray-500 font-medium uppercase tracking-tight">{item.role}</p>
                  </div>
                </div>
                <button className="text-gray-300 hover:text-blue-600 transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={14} fill={s <= Math.floor(item.ratings) ? '#EAB308' : 'none'} className={s <= Math.floor(item.ratings) ? 'text-yellow-500' : 'text-gray-200'} />
                ))}
                <span className="text-xs font-bold text-gray-900 ml-2">{item.ratings}</span>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed italic mb-6">
                "{item.comments}"
              </p>

              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-gray-400">
                  <div className="flex items-center gap-1.5 grayscale opacity-70">
                    <img src={`https://ui-avatars.com/api/?name=${item.interviewer}&background=random`} alt="" className="w-5 h-5 rounded-full" />
                    <span>Evaluated by {item.interviewer}</span>
                  </div>
                  <span>{item.date}</span>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-100 transition-colors">
                    <ThumbsUp size={14} /> Promote
                  </button>
                  <button className="flex-1 px-4 py-2 rounded-lg bg-red-50 text-red-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
                    <ThumbsDown size={14} /> Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="glass-card rounded-2xl border-dashed border-2 flex flex-col items-center justify-center p-8 text-center bg-gray-50/30 group hover:bg-white hover:border-blue-400 transition-all cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4 group-hover:scale-110 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
            <PlusCircle size={28} />
          </div>
          <h4 className="font-bold text-gray-900 uppercase tracking-tight">Add Feedback</h4>
          <p className="text-xs text-gray-500 mt-1 font-medium">Log evaluation for a recently completed interview</p>
        </div>
      </div>

      <section className="glass-card rounded-2xl overflow-hidden mt-10">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <span>Candidate Feedback History</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Technical</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Culture Fit</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Management</span>
          </div>
        </div>
        <div className="p-8 flex flex-col gap-8">
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-1.5 ring-4 ring-blue-100"></div>
              <div className="w-0.5 flex-1 bg-blue-100 rounded-full min-h-[60px]"></div>
            </div>
            <div className="flex-1 bg-blue-50/30 p-5 rounded-2xl border border-blue-100/50">
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-bold text-blue-900">Technical Round 3 - System Design</h5>
                <span className="bg-white px-2 py-0.5 rounded text-[10px] font-bold text-blue-600">PASSED</span>
              </div>
              <p className="text-sm text-blue-800 leading-relaxed">
                Candidate demonstrated excellent depth in distributed systems. Scalability concepts were spot on.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src="https://ui-avatars.com/api/?name=Aaron+Swift&background=random" className="w-6 h-6 rounded-full" alt="" />
                  <span className="text-xs font-bold text-blue-900/60">Aaron Swift</span>
                </div>
                <button className="text-blue-600 text-[10px] font-bold hover:underline">Full Recording</button>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-200 mt-1.5 ring-4 ring-gray-50"></div>
              <div className="w-0.5 flex-1 bg-gray-100 rounded-full min-h-[60px]"></div>
            </div>
            <div className="flex-1 bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-bold text-gray-500">Initial HR Screening</h5>
                <span className="bg-white px-2 py-0.5 rounded text-[10px] font-bold text-gray-400">COMPLETED</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed italic">
                Initial conversation covered expectations, notice period (2 months), and relocation interests. Profile matches core requirements.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img src="https://ui-avatars.com/api/?name=Megan+Fox&background=random" className="w-6 h-6 rounded-full" alt="" />
                  <span className="text-xs font-bold text-gray-400">Megan Fox</span>
                </div>
                <div className="flex gap-2">
                  <FileText size={16} className="text-gray-300" />
                  <Send size={16} className="text-gray-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
