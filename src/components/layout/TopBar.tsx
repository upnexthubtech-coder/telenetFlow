/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-280px)] z-40 h-16 bg-white/70 backdrop-blur-md border-b border-gray-100 flex justify-between items-center px-8">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search candidates, interviews, or reports..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-100 text-sm transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-500 relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-500">
            <Settings size={20} />
          </button>
        </div>

        <div className="h-8 w-px bg-gray-200"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 leading-none">Alex Thompson</p>
            <p className="text-[11px] text-gray-500 mt-1">Hiring Director</p>
          </div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARvf8XuhfVn1M6zDxNXxcyf_UiMOok80QNHnjGIvSBheDWlXUzmNgpEoFWMrwrfLj-_IlpD7byTwH0xukMgXk4Q7qcirzd5cH0CKsld0GuENJez3X3OP-kd_kpCWsFf2gY2y_qsF0ckbF5Rl9lxF7anAg-ToT0VF4INiX6TVwZO7OVklT4vsYMq7edCo2QheWcBuuj8YEmnyA9Hgs5GcPTGWikx0CMMPsVEqG7qGFA4rZWn_r9OsRhYcW9s9V3YTCamL0eLY1nNbLU" 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-blue-100 object-cover"
          />
        </div>
      </div>
    </header>
  );
}
