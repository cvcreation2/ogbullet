
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="bg-[#b38728] p-1.5 rounded">
                <i className="fas fa-gun text-black text-xl"></i>
              </div>
              <h2 className="text-2xl font-bold tracking-tighter">
                GLIZZY <span className="gold-gradient">BULLETS</span>
              </h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              The premier destination for high-end firearms, ammunition, and custom builds. Serving professional operators and enthusiasts globally.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start pt-4">
              <a href="#" className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-gray-400 hover:bg-[#b38728] hover:text-black transition-all">
                <i className="fab fa-facebook-f text-xs"></i>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-gray-400 hover:bg-[#b38728] hover:text-black transition-all">
                <i className="fab fa-twitter text-xs"></i>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-gray-400 hover:bg-[#b38728] hover:text-black transition-all">
                <i className="fab fa-instagram text-xs"></i>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-[#b38728] font-bold text-lg tracking-widest uppercase">Location</h3>
            <p className="text-gray-400 text-sm">
              North Port, Florida, USA
            </p>
            <h3 className="text-[#b38728] font-bold text-lg tracking-widest uppercase mt-6">Contact</h3>
            <p className="text-gray-400 text-sm">
              Phone: (772) 207-0558<br />
              Email: info@glizzybullets.com
            </p>
          </div>

          {/* Quick Info */}
          <div className="space-y-4">
             <h3 className="text-[#b38728] font-bold text-lg tracking-widest uppercase">Safe & Secure</h3>
             <ul className="text-gray-500 text-sm space-y-2">
               <li><i className="fas fa-shield-alt mr-2 text-[#b38728]"></i> 100% Secure Checkout</li>
               <li><i className="fas fa-undo mr-2 text-[#b38728]"></i> Easy Free Returns</li>
               <li><i className="fas fa-clock mr-2 text-[#b38728]"></i> 24/7 Professional Support</li>
               <li><i className="fas fa-shipping-fast mr-2 text-[#b38728]"></i> Discrete Global Shipping</li>
             </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#111] flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase font-bold tracking-widest">
          <p>© 2026 GLIZZY BULLETS GUNS & AMMO. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#b38728]">Privacy Policy</a>
            <a href="#" className="hover:text-[#b38728]">Terms of Service</a>
            <a href="#" className="hover:text-[#b38728]">FFL Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
