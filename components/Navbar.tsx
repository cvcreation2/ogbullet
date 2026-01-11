
import React from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a] border-b border-[#b38728]/30 shadow-2xl">
      <div className="bg-[#b38728] text-black text-[10px] py-1 px-4 text-center font-black uppercase tracking-[0.3em]">
        CRYPTO PAYMENTS: 15% OFF // FREE FFL TRANSFERS ON ALL GOLD PLATED ORDERS
      </div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setPage(Page.Home)}
          >
            <div className="relative">
               <div className="bg-gradient-to-tr from-[#b38728] to-[#fbf5b7] p-2 rounded transform group-hover:scale-110 group-hover:rotate-[360deg] transition-all duration-700">
                <i className="fas fa-crosshairs text-black text-2xl"></i>
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-black leading-none tracking-tighter italic">
                OG <span className="gold-gradient">BULLETS</span>
              </h1>
              <p className="text-[9px] text-gray-500 font-bold tracking-[0.4em] uppercase">Tactical Excellence</p>
            </div>
          </div>

          {/* Contact Info Header */}
          <div className="hidden lg:flex items-center space-x-12 text-[11px] font-black text-gray-400">
            <div className="flex items-center space-x-3">
              <i className="fas fa-bolt text-[#b38728] text-xl animate-pulse"></i>
              <div>
                <p className="text-white">NEXT-DAY DELIVERY</p>
                <p className="text-[9px]">ON ALL IN-STOCK GEAR</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 border-l border-gray-800 pl-8">
              <i className="fas fa-crown text-[#b38728] text-xl"></i>
              <div>
                <p className="text-white">VIP SUPPORT</p>
                <p className="text-[9px]">24/7 ENCRYPTED LINE</p>
              </div>
            </div>
          </div>

          {/* Cart Widget */}
          <div className="flex items-center space-x-6">
            <div className="relative cursor-pointer group flex items-center space-x-2">
              <span className="text-xs font-bold text-gray-500 hidden md:inline">CART //</span>
              <div className="relative">
                <i key={cartCount} className={`fas fa-shopping-bag text-2xl text-[#b38728] group-hover:scale-110 transition-transform ${cartCount > 0 ? 'animate-[bounce_0.5s_ease-in-out]' : ''}`}></i>
                <span className="absolute -top-2 -right-2 bg-white text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border border-black">
                  {cartCount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex justify-center border-t border-[#1a1a1a] py-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {Object.values(Page).map((page) => (
            <button
              key={page}
              onClick={() => setPage(page)}
              className={`px-6 py-1 text-xs font-black tracking-[0.2em] uppercase transition-all relative group ${
                currentPage === page ? 'text-white' : 'text-gray-500 hover:text-[#b38728]'
              }`}
            >
              {page}
              {currentPage === page && (
                <div className="absolute -bottom-3 left-0 w-full h-0.5 bg-[#b38728] shadow-[0_0_10px_#b38728]"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
