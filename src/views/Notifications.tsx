/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Bell, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  UserPlus, 
  Clock,
  MoreHorizontal,
  MailOpen,
  Settings
} from 'lucide-react';
import { motion } from 'motion/react';

const notifications = [
  { id: '1', type: 'interview', title: 'New Interview Scheduled', desc: 'Sarah Jenkins has been scheduled for Round 2 with Michael Scott.', time: '2 mins ago', unread: true, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: '2', type: 'offer', title: 'Offer Accepted! 🚀', desc: 'Michael Chen has formally accepted the offer for Senior Product Manager.', time: '4 hours ago', unread: true, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: '3', type: 'feedback', title: 'Feedback Requested', desc: 'Please provide evaluations for Alex Rivera\'s morning technical session.', time: '6 hours ago', unread: false, icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: '4', type: 'alert', title: 'Resume Parsing Failed', desc: 'Candidate #10291 legacy format could not be automatically indexed.', time: 'Yesterday', unread: false, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: '5', type: 'hiring', title: 'Candidate Pipeline Update', desc: '14 new applications received for the "Full Stack Developer" opening.', time: 'Yesterday', unread: false, icon: UserPlus, color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

export default function Notifications() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Notification Center</h2>
          <p className="text-gray-500 mt-1">Stay updated with candidates, interviews, and hiring progress.</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-all"><MailOpen size={20} /></button>
          <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-all"><Settings size={20} /></button>
        </div>
      </div>

      <div className="flex items-center gap-6 border-b border-gray-100 pb-4">
        {['All Alerts', 'Interviews', 'Candidates', 'Offerer Management'].map((tab, i) => (
          <button key={tab} className={`text-sm font-bold uppercase tracking-widest pb-1 transition-all relative ${
            i === 0 ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
          }`}>
            {tab}
            {i === 0 && <span className="absolute bottom-[-17px] left-0 right-0 h-1 bg-blue-600 rounded-full"></span>}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {notifications.map((note, idx) => (
          <motion.div 
            key={note.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className={`glass-card p-6 rounded-2xl flex items-start gap-5 cursor-pointer relative overflow-hidden group transition-all hover:translate-x-1 border-transparent ${
              note.unread ? 'bg-white shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border-blue-100' : 'bg-white/40 opacity-80'
            }`}
          >
            {note.unread && <div className="absolute top-0 right-0 w-8 h-8 rounded-bl-3xl bg-blue-600/10 flex items-center justify-center"><div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div></div>}
            
            <div className={`p-3 rounded-2xl ${note.bg} ${note.color} flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <note.icon size={22} />
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-sm font-bold text-gray-900">{note.title}</h4>
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest italic flex-shrink-0">
                  <Clock size={12} /> {note.time}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">{note.desc}</p>
              
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="px-4 py-1.5 bg-gray-900 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:brightness-125 transition-all">Details</button>
                <button className="px-4 py-1.5 bg-gray-100 text-gray-500 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-gray-200 transition-all">Dismiss</button>
              </div>
            </div>

            <button className="p-2 text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-all">
              <MoreHorizontal size={20} />
            </button>
          </motion.div>
        ))}
      </div>
      
      <div className="pt-6 flex justify-center">
        <button className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-8 py-3 rounded-xl hover:bg-blue-100 transition-all">
          Load Older Notifications
        </button>
      </div>
    </div>
  );
}
