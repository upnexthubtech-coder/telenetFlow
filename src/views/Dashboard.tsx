/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  UserPlus, 
  Clock,
  TrendingUp,
  History,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Total Interviews', value: '124', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+4%' },
  { label: "Today's Interviews", value: '8', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Selected', value: '42', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Rejected', value: '15', icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  { label: 'Upcoming Joining', value: '12', icon: UserPlus, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Pending Interviews', value: '5', icon: Clock, color: 'text-gray-600', bg: 'bg-gray-50' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Talent Pipeline Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-2 bg-white border border-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all shadow-sm active:scale-95">
            <Calendar size={18} />
            Schedule Interview
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
            <UserPlus size={18} />
            Add Candidate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-5 rounded-2xl flex flex-col gap-3 group hover:shadow-md transition-all cursor-default"
          >
            <div className="flex justify-between items-start">
              <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              {stat.trend && (
                <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {stat.trend}
                </span>
              )}
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-lg font-bold text-gray-900">Hiring Trends</h4>
              <p className="text-sm text-gray-500">Monthly volume of applications vs hires</p>
            </div>
            <select className="bg-gray-50 border-none rounded-lg text-sm px-4 py-1.5 focus:ring-2 focus:ring-blue-100 cursor-pointer outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-2 relative">
            <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none opacity-50">
              <div className="border-t border-gray-100 w-full"></div>
              <div className="border-t border-gray-100 w-full"></div>
              <div className="border-t border-gray-100 w-full"></div>
              <div className="border-t border-gray-100 w-full"></div>
            </div>
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-3 group relative h-full justify-end">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${[60, 45, 75, 55, 85, 70][i]}%` }}
                  className="w-full bg-blue-600/10 rounded-t-lg group-hover:bg-blue-600/20 transition-all cursor-pointer relative"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
                <span className="text-xs text-gray-500 font-medium">{month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex flex-col">
          <h4 className="text-lg font-bold text-gray-900">Interview Success Rate</h4>
          <p className="text-sm text-gray-500 mb-8">Candidate conversion metrics</p>
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  className="text-gray-100" 
                  cx="80" cy="80" r="70" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                />
                <motion.circle 
                  initial={{ strokeDashoffset: 440 }}
                  animate={{ strokeDashoffset: 123 }}
                  className="text-blue-600" 
                  cx="80" cy="80" r="70" 
                  fill="transparent" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                  strokeDasharray="440"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">72%</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Avg. Success</span>
              </div>
            </div>
            <div className="mt-8 w-full space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-xs text-gray-600">Selected</span>
                </div>
                <span className="text-xs font-bold text-gray-900">72%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                  <span className="text-xs text-gray-600">Rejected / On Hold</span>
                </div>
                <span className="text-xs font-bold text-gray-900">28%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-bold text-gray-900 font-sans">Recent Activity</h4>
          <button className="text-blue-600 text-sm font-semibold hover:underline">View All Activity</button>
        </div>
        <div className="space-y-6">
          {[
            { name: 'Sarah Jenkins', action: 'was moved to', target: 'Final Technical Round', sub: 'Senior UI Engineer', time: '2 hours ago', dept: 'Engineering', icon: History, color: 'text-blue-600', bg: 'bg-blue-50' },
            { name: 'Michael Chen', action: 'accepted the offer for', target: 'Product Manager', sub: 'role', time: '4 hours ago', dept: 'Product', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
            { name: 'Candidate #8921', action: 'rejected the offer for', target: 'Data Scientist', sub: '', time: 'Yesterday at 5:14 PM', dept: 'Data Science', icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 hover:bg-gray-50/50 rounded-xl transition-colors cursor-pointer border-l-4 border-transparent hover:border-blue-600 group">
              <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${item.bg} ${item.color}`}>
                <item.icon size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-bold">{item.name}</span> {item.action}{' '}
                  <span className="text-blue-600 font-bold">{item.target}</span> {item.sub}
                </p>
                <p className="text-[11px] text-gray-400 mt-1 font-medium">{item.time} • HR Team A</p>
              </div>
              <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-wider self-center">
                {item.dept}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
