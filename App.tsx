
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { Page, Product } from './types';
import { PRODUCTS } from './constants';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Shop);
  const [cart, setCart] = useState<Product[]>([]);
  const [finish, setFinish] = useState('gold');
  const [attachment, setAttachment] = useState<string[]>([]);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Tracking State
  const [trackId, setTrackId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [trackProgress, setTrackProgress] = useState(0);

  // Notification State
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const triggerActionLoader = (callback: () => void) => {
    setIsActionLoading(true);
    setTimeout(() => {
      callback();
      setIsActionLoading(false);
    }, 1200);
  };

  const handleAiMessage = async () => {
    if (!aiInput.trim()) return;
    const userText = aiInput;
    setChatMessages(prev => [...prev, {role: 'user', text: userText}]);
    setAiInput('');
    setIsAiLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: `You are the OG Bullets Tactical AI Support. Mission: Help with Bitcoin via Simplex/Abra and Weapon Forge. 15% discount for BTC. Direct users on how to use Cash App and Simplex.`
        }
      });
      setChatMessages(prev => [...prev, {role: 'ai', text: response.text || "Signal interrupted."}]);
    } catch (e) {
      setChatMessages(prev => [...prev, {role: 'ai', text: "Comms jammed."}]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    if (window.confirm(`LOCK & LOAD: CONFIRM ACQUISITION OF ${product.name.toUpperCase()}?`)) {
      triggerActionLoader(() => {
        setCart([...cart, product]);
        setNotification(`SECURED: ${product.name}`);
        setTimeout(() => setNotification(null), 3000);
      });
    }
  };

  const handleTrack = () => {
    if (!trackId) return;
    triggerActionLoader(() => {
      setIsTracking(true);
      setTrackProgress(0);
      const interval = setInterval(() => {
        setTrackProgress(p => {
          if (p >= 85) {
            clearInterval(interval);
            return 85;
          }
          return p + 5;
        });
      }, 100);
    });
  };

  const toggleAttachment = (name: string) => {
    setAttachment(prev => 
      prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]
    );
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.Shop:
        return (
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 space-y-24">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="flex-1">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-2 border-gray-900 pb-10">
                  <div className="relative">
                    <h2 className="text-7xl font-black tracking-tighter mb-2 italic relative z-10 uppercase">
                      ELITE <span className="gold-gradient">ARMORY</span>
                    </h2>
                    <p className="text-[10px] text-[#b38728] font-black uppercase tracking-[0.5em] ml-1">Precision. Prestige. Power.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                  {PRODUCTS.map(product => (
                    <div key={product.id} className="product-card bg-[#0d0d0d] border border-gray-800/50 group relative overflow-hidden p-1 shadow-2xl">
                      <div className="gold-border absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none z-20"></div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#050505]">
                        <img 
                          src={product.image} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" 
                          alt={product.name} 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all z-30">
                          <button onClick={() => addToCart(product)} className="gold-bg text-black font-black px-8 py-2.5 text-[10px] uppercase shadow-xl">ACQUIRE WEAPON</button>
                        </div>
                        {product.tag && (
                          <div className="absolute top-4 left-4 gold-bg text-black text-[8px] px-2 py-0.5 font-black uppercase tracking-tighter">
                            {product.tag}
                          </div>
                        )}
                      </div>
                      <div className="p-6 relative z-10">
                        <h3 className="text-base font-bold text-white group-hover:gold-gradient transition-all mb-4 uppercase truncate">{product.name}</h3>
                        <div className="flex items-center justify-between border-t border-gray-900 pt-4">
                          <span className="text-xl font-black text-white italic">${product.price.toLocaleString()}</span>
                          {product.isCustomizable && (
                            <button onClick={() => setCurrentPage(Page.Customizer)} className="text-[10px] text-[#b38728] font-black border border-[#b38728]/30 px-3 py-1 hover:bg-[#b38728] hover:text-black transition-colors uppercase">Forge</button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-80"><Sidebar /></div>
            </div>

            {/* Testimonials - Field Reports */}
            <section className="pt-20 border-t border-gray-900">
              <h3 className="text-4xl font-black mb-12 text-center italic tracking-tighter uppercase">FIELD <span className="gold-gradient">REPORTS</span></h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: "OPERATOR_J", text: "The gold plating on the PPK is flawless. Passed every field test with prestige.", rating: 5 },
                  { name: "GHOST_UNIT_7", text: "Custom suppressors from the Forge are silent as death. Discrete shipping was a plus.", rating: 5 },
                  { name: "SULTAN_EX", text: "Acquired the Sultan's SMG. A true masterpiece of engineering and wealth.", rating: 5 }
                ].map((t, i) => (
                  <div key={i} className="bg-[#0a0a0a] p-8 border border-gray-800 relative group hover:border-[#b38728] transition-all">
                    <div className="flex text-[#b38728] mb-4 text-[10px] gap-1">
                      {[...Array(t.rating)].map((_, j) => <i key={j} className="fas fa-star"></i>)}
                    </div>
                    <p className="text-gray-400 text-sm italic mb-6 leading-relaxed uppercase">"{t.text}"</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black tracking-widest text-[#b38728]">{t.name} // VETTED</span>
                      <i className="fas fa-certificate text-gray-800 group-hover:text-[#b38728]"></i>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Order Tracking - Extraction Status */}
            <section className="bg-[#050505] p-12 border-2 border-gray-900 shadow-2xl text-center">
              <h3 className="text-2xl font-black gold-gradient mb-8 italic uppercase tracking-widest">MISSION TRACKING // EXTRACTION STATUS</h3>
              <div className="max-w-xl mx-auto flex gap-4">
                <input 
                  type="text" 
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  placeholder="ENTER ORDER ID (e.g. OG-772)..." 
                  className="flex-grow bg-black border border-gray-800 p-4 text-xs font-black text-white outline-none focus:border-[#b38728] uppercase tracking-widest"
                />
                <button onClick={handleTrack} className="gold-bg text-black font-black px-8 py-4 uppercase text-[10px]">TRACK</button>
              </div>
              
              {isTracking && (
                <div className="mt-12 max-w-2xl mx-auto space-y-6">
                  <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <span>In Armory</span>
                    <span className={trackProgress >= 50 ? "text-[#b38728]" : ""}>In Transit</span>
                    <span className={trackProgress === 100 ? "text-[#b38728]" : ""}>Extraction Point</span>
                  </div>
                  <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                    <div className="h-full bg-[#b38728] shadow-[0_0_15px_#b38728] transition-all duration-1000" style={{width: `${trackProgress}%`}}></div>
                  </div>
                  <p className="text-[10px] text-[#b38728] font-bold animate-pulse uppercase tracking-[0.3em]">
                    {trackProgress < 50 ? "STATUS: FORGING COMPLETED // PREPARING SHIPMENT" : "STATUS: EN ROUTE // SECURE COURIER ACTIVE"}
                  </p>
                </div>
              )}
            </section>
          </div>
        );
      case Page.HowToPay:
        return (
          <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-16">
            <h2 className="text-6xl font-black mb-8 gold-gradient italic uppercase">PAYMENT TERMINAL</h2>
            <div className="bg-[#0a0a0a] border-2 border-gray-900 p-8 shadow-2xl">
              <h3 className="text-2xl font-black text-[#b38728] mb-6">INTEL: CASH APP DEPLOYMENT</h3>
              <div className="video-container mb-8">
                <iframe 
                  src="https://www.youtube.com/embed/9LpC_5Ke5HE" 
                  title="How to Pay" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                 <div className="bg-black/80 p-6 border border-gray-800">
                    <div className="text-[#b38728] text-3xl mb-4 font-black">01</div>
                    <p className="text-white font-black text-xs uppercase mb-2">SCAN & PAY</p>
                    <p className="text-gray-500 text-[10px] uppercase">Locate the QR code at checkout or use our $Cashtag.</p>
                 </div>
                 <div className="bg-black/80 p-6 border border-gray-800">
                    <div className="text-[#b38728] text-3xl mb-4 font-black">02</div>
                    <p className="text-white font-black text-xs uppercase mb-2">ORDER ID</p>
                    <p className="text-gray-500 text-[10px] uppercase">CRITICAL: Enter your Order ID in the payment note.</p>
                 </div>
                 <div className="bg-black/80 p-6 border border-gray-800">
                    <div className="text-[#b38728] text-3xl mb-4 font-black">03</div>
                    <p className="text-white font-black text-xs uppercase mb-2">VERIFICATION</p>
                    <p className="text-gray-500 text-[10px] uppercase">Auto-sync takes 1-5 mins once signal is received.</p>
                 </div>
              </div>
            </div>
          </div>
        );
      case Page.Bitcoin:
        return (
          <div className="max-w-4xl mx-auto px-4 py-20">
            <h2 className="text-6xl font-black mb-4 gold-gradient italic uppercase text-center">BUY BITCOIN ONLINE</h2>
            <div className="bg-[#0a0a0a] border border-gray-900 p-10 space-y-12 shadow-2xl">
              <section className="border-l-4 border-[#b38728] pl-6">
                <h3 className="text-[#b38728] font-black text-xl mb-4 italic uppercase">01. Setup Abra Portfolio</h3>
                <p className="text-gray-400 text-sm leading-relaxed uppercase">Download Abra. Tap +Add Money then Visa/Mastercard. Copy your Bitcoin Address.</p>
              </section>
              <div className="pt-8 border-t border-gray-900 flex justify-center">
                <a href="https://www.simplex.com" target="_blank" rel="noreferrer" className="gold-bg text-black font-black px-12 py-5 uppercase tracking-[0.4em] shadow-xl">CONNECT TO SIMPLEX</a>
              </div>
            </div>
          </div>
        );
      case Page.Customizer:
        return (
          <div className="max-w-7xl mx-auto px-4 py-20">
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
               <div className="lg:col-span-8 bg-[#050505] aspect-video border-2 border-gray-900 relative rounded flex items-center justify-center overflow-hidden shadow-2xl">
                  <div className="relative transform scale-125">
                    <i className={`fas fa-gun text-[15rem] transition-all duration-700 ${finish === 'gold' ? 'gold-gradient drop-shadow-[0_0_40px_#b38728]' : 'text-gray-800'}`}></i>
                    {attachment.includes('Scope') && <div className="absolute top-[-30px] left-[40%] bg-gray-900 w-20 h-6 border border-[#b38728] flex items-center justify-center text-[7px] font-black text-white italic">OPTIC_V3</div>}
                    {attachment.includes('Silencer') && <div className="absolute top-[45%] right-[-80px] bg-black w-20 h-4 border-l-2 border-[#b38728] flex items-center justify-center text-[7px] font-black text-white italic">SUPPRESSOR</div>}
                  </div>
                  <div className="absolute top-4 left-4 p-4 text-[10px] font-black bg-black/60 border border-gray-800 text-[#b38728] uppercase tracking-widest">
                    FRAME: {finish.toUpperCase()} PLATING
                  </div>
               </div>
               <div className="lg:col-span-4 space-y-10">
                 <h3 className="text-xl font-black italic gold-gradient uppercase tracking-widest border-b border-gray-900 pb-4">WEAPON FORGE V2</h3>
                 <button onClick={() => setFinish(finish === 'gold' ? 'matte' : 'gold')} className="w-full py-6 font-black gold-bg text-black uppercase tracking-widest shadow-lg hover:brightness-110 transition-all">TOGGLE PLATING</button>
                 <div className="grid grid-cols-2 gap-4">
                   {['Scope', 'Silencer', 'Laser', 'Grip'].map(mod => (
                     <button 
                        key={mod} 
                        onClick={() => toggleAttachment(mod)} 
                        className={`py-4 text-[10px] font-black border uppercase transition-all ${attachment.includes(mod) ? 'border-[#b38728] bg-[#b38728]/20 text-[#b38728]' : 'border-gray-800 text-gray-500 hover:text-white hover:border-[#b38728]/50'}`}
                     >
                       {mod} {attachment.includes(mod) ? '✓' : '+'}
                     </button>
                   ))}
                 </div>
                 <div className="p-4 bg-gray-900/30 border border-gray-900 text-[10px] text-gray-500 uppercase italic">
                    Mods added: {attachment.length > 0 ? attachment.join(', ') : 'NONE'}
                 </div>
               </div>
             </div>
          </div>
        );
      case Page.Contact:
        return (
          <div className="max-w-7xl mx-auto px-4 py-24 text-center">
            <h2 className="text-7xl font-black mb-4 gold-gradient italic tracking-tighter uppercase">SECURE COMMS</h2>
            <div className="max-w-3xl mx-auto bg-[#0a0a0a] p-16 border-2 border-gray-900 shadow-2xl relative">
               <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                 <input type="text" placeholder="OPERATOR CALLSIGN" className="w-full bg-black border border-gray-800 p-5 text-xs font-black focus:border-[#b38728] outline-none text-white uppercase" />
                 <textarea rows={6} placeholder="TRANSMISSION DETAILS" className="w-full bg-black border border-gray-800 p-5 text-xs font-black focus:border-[#b38728] outline-none text-white uppercase"></textarea>
                 <button className="w-full gold-bg text-black font-black py-5 uppercase tracking-[0.4em] text-sm">ESTABLISH UPLINK</button>
               </form>
            </div>
          </div>
        );
      default:
        return <div className="h-screen flex items-center justify-center text-4xl gold-gradient font-black italic uppercase">Targetting...</div>;
    }
  };

  return (
    <div className="min-h-screen camo-bg selection:bg-[#b38728] selection:text-black">
      {/* Action Loader Overlay */}
      {isActionLoading && (
        <div className="fixed inset-0 bg-black/80 z-[200] flex flex-col items-center justify-center backdrop-blur-sm">
           <div className="relative">
              <i className="fas fa-life-ring text-8xl text-[#b38728] animate-revolver" style={{clipPath: 'circle(50% at 50% 50%)'}}></i>
              <div className="absolute inset-0 flex items-center justify-center">
                  <i className="fas fa-crosshairs text-black text-2xl"></i>
              </div>
          </div>
          <p className="mt-8 text-[#b38728] font-black tracking-[0.8em] text-sm uppercase animate-pulse">Processing Intel...</p>
        </div>
      )}

      <div className="tactical-overlay min-h-screen flex flex-col">
        {notification && (
          <div className="fixed top-24 right-8 z-[110] gold-bg text-black font-black px-6 py-3 shadow-[0_0_20px_#b38728] border-2 border-white animate-bounce text-xs uppercase tracking-widest">
            <i className="fas fa-check-circle mr-2"></i> {notification}
          </div>
        )}
        <Navbar currentPage={currentPage} setPage={setCurrentPage} cartCount={cart.length} />
        <main className="flex-grow">{renderContent()}</main>
        <Footer />

        {/* AI Tactical Chat Widget */}
        <div className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 ${isAiOpen ? 'w-80 h-[500px]' : 'w-16 h-16'}`}>
          {!isAiOpen ? (
            <button onClick={() => setIsAiOpen(true)} className="w-full h-full gold-bg rounded-full flex items-center justify-center shadow-[0_0_20px_#b38728] hover:scale-110 transition-transform">
              <i className="fas fa-robot text-black text-2xl"></i>
            </button>
          ) : (
            <div className="w-full h-full bg-[#0a0a0a] border-2 border-[#b38728] rounded-xl overflow-hidden flex flex-col shadow-[0_0_40px_rgba(0,0,0,0.8)]">
              <div className="gold-bg p-4 flex justify-between items-center">
                <span className="text-black font-black text-xs uppercase tracking-widest">TACTICAL AI ADVISOR</span>
                <button onClick={() => setIsAiOpen(false)} className="text-black"><i className="fas fa-times"></i></button>
              </div>
              <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4 bg-black/40">
                <div className="bg-gray-900/80 p-3 text-[9px] font-bold text-[#b38728] border border-[#b38728]/20 rounded uppercase italic">Mission Intel Standing By...</div>
                {chatMessages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 text-[10px] font-bold tracking-tight uppercase ${m.role === 'user' ? 'bg-[#b38728] text-black rounded-l-lg rounded-tr-lg' : 'bg-gray-900 text-white border border-[#b38728]/30 rounded-r-lg rounded-tl-lg'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isAiLoading && <div className="text-[#b38728] text-[8px] animate-pulse uppercase">ENCRYPTING...</div>}
              </div>
              <div className="p-4 bg-black/80 border-t border-gray-800">
                <div className="flex gap-2">
                  <input 
                    value={aiInput} 
                    onChange={e => setAiInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && handleAiMessage()}
                    className="flex-grow bg-[#111] border border-gray-800 p-2 text-[10px] text-white outline-none focus:border-[#b38728] uppercase" 
                    placeholder="SIGNAL..." 
                  />
                  <button onClick={handleAiMessage} className="gold-bg px-4 py-2 text-black"><i className="fas fa-paper-plane"></i></button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
