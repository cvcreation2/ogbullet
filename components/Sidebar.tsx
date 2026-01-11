
import React from 'react';
import { CATEGORIES } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <aside className="space-y-12">
      {/* Search */}
      <div className="bg-[#0a0a0a] p-8 border-l-4 border-[#b38728] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#b38728]/5 -rotate-45 translate-x-10 -translate-y-10 group-hover:bg-[#b38728]/10 transition-all"></div>
        <h3 className="text-2xl font-black mb-6 flex items-center tracking-tighter italic">
          <span className="gold-gradient">SEARCH //</span>
        </h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="FIND EQUIPMENT..." 
            className="w-full bg-black border border-gray-800 px-5 py-4 text-[10px] font-black focus:outline-none focus:border-[#b38728] text-white tracking-widest placeholder:text-gray-700 uppercase"
          />
          <button className="absolute right-4 top-4 text-gray-500 hover:text-[#b38728] transition-colors">
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-[#0a0a0a] p-8 border-l-4 border-[#b38728] shadow-2xl relative">
        <div className="absolute top-4 right-4 text-[8px] text-[#b38728] font-black animate-pulse">DIV_SELECT_ACTIVE</div>
        <h3 className="text-2xl font-black mb-8 flex items-center tracking-tighter italic">
          <span className="gold-gradient">DIVISIONS //</span>
        </h3>
        <ul className="space-y-4">
          {CATEGORIES.map((cat, idx) => (
            <li key={cat} className="group">
              <a href="#" className={`text-xs font-black flex items-center transition-all tracking-widest uppercase ${idx === 0 ? 'text-white' : 'text-gray-500 hover:text-white'}`}>
                <span className={`w-3 h-3 rounded-full mr-4 border flex items-center justify-center transition-all ${idx === 0 ? 'border-[#b38728] shadow-[0_0_8px_#b38728]' : 'border-gray-700 group-hover:border-[#b38728]'}`}>
                  <div className={`w-1 h-1 rounded-full ${idx === 0 ? 'bg-[#b38728]' : 'bg-transparent group-hover:bg-[#b38728]'}`}></div>
                </span>
                {cat}
                {idx === 0 && <i className="fas fa-caret-left ml-auto text-[#b38728] text-[10px]"></i>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Tactical Tags */}
      <div className="bg-[#0a0a0a] p-8 border-l-4 border-[#b38728] shadow-2xl">
        <h3 className="text-2xl font-black mb-8 flex items-center tracking-tighter italic">
          <span className="gold-gradient">TAGS //</span>
        </h3>
        <div className="flex flex-wrap gap-3">
          {['GHOST', '24K', 'ARMORY', 'OG-ELITE', 'BALLISTIC', 'VIP-ONLY'].map(tag => (
            <span key={tag} className="text-[9px] font-black border border-gray-900 px-4 py-2 text-gray-500 hover:border-[#b38728] hover:text-[#b38728] hover:bg-black cursor-pointer transition-all uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      {/* Ammo Count (Visual decoration) */}
      <div className="p-8 border border-gray-900/50 opacity-40">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Inventory Status</span>
          <span className="text-[10px] font-black text-[#b38728]">CRITICAL</span>
        </div>
        <div className="h-1 bg-gray-900 w-full overflow-hidden">
          <div className="h-full bg-red-600 w-3/4 animate-pulse"></div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
