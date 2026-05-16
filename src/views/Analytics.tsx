/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Calendar, 
  Download, 
  Share2, 
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Users,
  Briefcase
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Analytics() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Recruitment Intelligence</h2>
          <p className="text-gray-500 mt-1">Data-driven insights into your hiring lifecycle</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm">
            <Calendar size={18} />
            Period: Last 30 Days
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:brightness-110 active:scale-95 transition-all">
            <Download size={18} />
            Download Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Conversion Rate', value: '18.4%', trend: '+2.1%', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Avg. Days to Hire', value: '24', trend: '-3 days', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Open Positions', value: '42', trend: '12 new', icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Cost per Hire', value: '$2,450', trend: '-15%', icon: BarChart3, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {stat.trend.startsWith('+') ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card rounded-2xl p-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Sourcing Efficiency</h3>
              <p className="text-sm text-gray-500">Performance by original application source</p>
            </div>
            <button className="text-gray-400 hover:text-blue-600 transition-colors"><MoreHorizontal size={20} /></button>
          </div>
          <div className="space-y-6">
            {[
              { source: 'LinkedIn Ref', count: 450, color: 'bg-blue-500', width: '85%' },
              { source: 'Indeed Jobs', count: 320, color: 'bg-indigo-500', width: '65%' },
              { source: 'Direct Referral', count: 180, color: 'bg-emerald-500', width: '45%' },
              { source: 'External Agency', count: 120, color: 'bg-amber-500', width: '25%' },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                  <span className="text-gray-500">{item.source}</span>
                  <span className="text-gray-900">{item.count} Apps</span>
                </div>
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden flex">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: item.width }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full rounded-full ${item.color} shadow-sm shadow-black/5`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Hiring Funnel</h3>
              <p className="text-sm text-gray-500">Candidate drop-off across stages</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold uppercase">Weekly</button>
              <button className="px-3 py-1 bg-gray-50 text-gray-400 rounded-lg text-[10px] font-bold uppercase">Monthly</button>
            </div>
          </div>
          <div className="relative h-64 flex items-end justify-around gap-4">
            {[
              { stage: 'Applied', val: 100, color: 'bg-blue-400' },
              { stage: 'Screening', val: 75, color: 'bg-indigo-400' },
              { stage: 'Interview', val: 40, color: 'bg-purple-400' },
              { stage: 'Offer', val: 15, color: 'bg-emerald-400' },
              { stage: 'Hired', val: 8, color: 'bg-blue-600' },
            ].map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${s.val}%` }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className={`w-full ${s.color} rounded-t-xl relative group cursor-help`}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {s.val}% Conversion
                  </div>
                </motion.div>
                <div className="text-center font-bold">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-none">{s.stage}</p>
                  <p className="text-xs text-gray-900 mt-1">{s.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-white via-white to-blue-50/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Department Performance</h3>
            <p className="text-sm text-gray-500">Recruitment velocity and satisfaction metrics</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold uppercase shadow-lg shadow-blue-200">Velocity</button>
            <button className="px-4 py-1.5 text-gray-400 rounded-lg text-xs font-bold uppercase transition-colors hover:text-blue-600">Cost</button>
            <button className="px-4 py-1.5 text-gray-400 rounded-lg text-xs font-bold uppercase transition-colors hover:text-blue-600">Quality</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { dept: 'Engineering', velocity: 'Fast', avg: '18 Days', score: 4.8, count: 120 },
            { dept: 'UX Design', velocity: 'Steady', avg: '24 Days', score: 4.5, count: 85 },
            { dept: 'Product Dept.', velocity: 'In Progress', avg: '32 Days', score: 4.2, count: 45 },
          ].map((d, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-gray-50 text-gray-500 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Users size={20} />
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-900">{d.avg}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Avg Time</p>
                </div>
              </div>
              <h4 className="text-lg font-bold text-gray-900 tracking-tight">{d.dept}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{d.count} Applications / 12 Hires</p>
              
              <div className="mt-8 flex justify-between items-center border-t border-gray-50 pt-4">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-[9px]">Hiring Velocity</p>
                  <p className="text-xs text-emerald-600 font-bold mt-1">{d.velocity}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-[9px]">Satisfaction</p>
                  <div className="flex items-center gap-1 mt-1 font-bold text-xs text-gray-900">
                    <Star size={10} fill="currentColor" className="text-amber-500" />
                    {d.score}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
