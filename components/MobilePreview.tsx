import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, Heart, Home, User, ShoppingCart, ArrowLeft, Star, Plus, Check, Sparkles, Wifi, Battery, Signal } from 'lucide-react';
import { StoreConfig } from '../types';

interface MobilePreviewProps {
  config: StoreConfig;
  isBuilding?: boolean;
}

export const MobilePreview: React.FC<MobilePreviewProps> = ({ config, isBuilding = false }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [cartCount, setCartCount] = useState(0);
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Analyzing your brand vision...",
    "Generating UI components...",
    "Curating custom color palette...",
    "Optimizing mobile experience...",
    "Finalizing your storefront..."
  ];

  useEffect(() => {
    if (isBuilding) {
      const interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingMessages.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isBuilding]);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const toggleLike = (id: number) => {
    setLikedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    if (!likedItems.includes(id)) {
      setShowToast("Added to Wishlist!");
    }
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    setShowToast("Added to Cart!");
  };

  const getDeviceColors = () => {
    switch(config.deviceColor) {
      case 'midnight': return { frame: 'bg-[#0f172a]', bezel: 'ring-[#1e293b]', accent: 'bg-[#334155]' };
      case 'silver': return { frame: 'bg-[#e2e8f0]', bezel: 'ring-[#cbd5e1]', accent: 'bg-[#94a3b8]' };
      case 'gold': return { frame: 'bg-[#fef3c7]', bezel: 'ring-[#fde68a]', accent: 'bg-[#d97706]' };
      default: return { frame: 'bg-[#1a1a1a]', bezel: 'ring-[#333333]', accent: 'bg-[#444444]' };
    }
  };

  const deviceColors = getDeviceColors();

  const getThemeBg = () => {
    switch(config.theme) {
      case 'vibrant': return 'bg-pink-50';
      case 'nature': return 'bg-emerald-50';
      case 'classic': return 'bg-slate-100';
      default: return 'bg-gray-50';
    }
  };

  const renderContent = () => {
    if (isBuilding) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white h-full">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-indigo-100 rounded-full scale-150 blur-2xl animate-pulse"></div>
            <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-indigo-50">
               <Sparkles className="w-12 h-12 text-indigo-600 animate-bounce" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Building Your App</h3>
          <div className="space-y-4 w-full max-w-[200px]">
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}></div>
            </div>
            <p className="text-sm font-medium text-slate-500 animate-pulse min-h-[40px]">
              {loadingMessages[loadingStep]}
            </p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'search':
        return (
          <div className="p-5 animate-in fade-in duration-300">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2"
                style={{ borderColor: config.primaryColor + '20' }}
              />
            </div>
            <h3 className="font-bold text-gray-800 mb-4">Trending Searches</h3>
            <div className="flex flex-wrap gap-2">
              {(config.categories.length > 0 ? config.categories : ['Best Sellers', 'New Arrivals']).map(tag => (
                <span key={tag} className="px-4 py-2 bg-white border border-gray-100 rounded-full text-xs font-medium text-gray-600 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        );
      case 'cart':
        return (
          <div className="flex flex-col items-center justify-center flex-1 p-10 text-center animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
              <ShoppingCart className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {cartCount > 0 ? `You have ${cartCount} items` : 'Your cart is empty'}
            </h3>
            <p className="text-sm text-gray-500 mb-8">
              {cartCount > 0 ? 'Ready to checkout your amazing picks?' : 'Looks like you haven\'t added anything yet.'}
            </p>
            <button 
              onClick={() => setActiveTab('home')}
              className="px-8 py-3 rounded-2xl text-white font-bold transition-transform active:scale-95 shadow-lg"
              style={{ backgroundColor: config.primaryColor }}
            >
              Start Shopping
            </button>
          </div>
        );
      case 'profile':
        return (
          <div className="p-5 animate-in slide-in-from-right-10 duration-300">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-white shadow-md overflow-hidden">
                  <img src="https://picsum.photos/seed/user/200" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-gray-800">Demo User</h3>
                   <p className="text-sm text-gray-500">Free Account</p>
                </div>
             </div>
             <div className="space-y-3">
                {['My Orders', 'Wishlist', 'Address Book', 'Payment Methods', 'Settings'].map(item => (
                  <div key={item} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-gray-50 shadow-sm cursor-pointer hover:bg-gray-50">
                    <span className="font-medium text-gray-700">{item}</span>
                    <ArrowLeft className="w-4 h-4 text-gray-300 rotate-180" />
                  </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <div className="animate-in fade-in duration-500 pb-20">
            <div className="p-5">
              <div 
                className="rounded-3xl p-8 text-white shadow-lg relative overflow-hidden min-h-[220px] flex flex-col justify-center transition-all group"
                style={{ 
                  background: `linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor})` 
                }}
              >
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium mb-3">
                    Exclusive Selection
                  </span>
                  <h2 className="text-3xl font-bold leading-tight mb-3">
                    {config.tagline || "Welcome to our store"}
                  </h2>
                  <button 
                    onClick={addToCart}
                    className="bg-white text-gray-900 px-6 py-2.5 rounded-xl text-sm font-bold mt-2 shadow-sm active:scale-95 transition-all"
                  >
                    Shop Now
                  </button>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
              </div>
            </div>

            <div className="px-5 mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800 text-lg">Categories</h3>
                <span className="text-sm text-gray-400 cursor-pointer">See All</span>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {(config.categories.length > 0 ? config.categories : ['General', 'Sale']).map((cat, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden p-2 group-hover:shadow-md transition-all">
                      <img src={`https://picsum.photos/seed/${cat}/150`} alt={cat} className="w-full h-full object-cover rounded-xl" />
                    </div>
                    <span className="text-xs font-medium text-gray-600 text-center leading-tight">{cat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5">
               <h3 className="font-bold text-gray-800 mb-4 text-lg">Featured Products</h3>
               <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                      <div className="relative aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden group">
                        <img 
                          src={`https://picsum.photos/seed/${config.name + item}/400`} 
                          alt="Product"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <button 
                          onClick={() => toggleLike(item)}
                          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm backdrop-blur transition-all ${likedItems.includes(item) ? 'bg-red-50 text-red-500' : 'bg-white/90 text-gray-400 hover:text-gray-600'}`}
                        >
                          <Heart className={`w-4 h-4 ${likedItems.includes(item) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      <div className="px-1">
                        <h4 className="text-base font-semibold text-gray-800 truncate">Premium {config.categories[0] || 'Item'}</h4>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-base font-bold" style={{ color: config.primaryColor }}>$49.99</span>
                          <button 
                            onClick={addToCart}
                            className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-all active:scale-90"
                            style={{ backgroundColor: config.primaryColor }}
                          >
                            <Plus className="w-5 h-5 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="px-5 mt-8 mb-6">
               <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                 <h4 className="font-bold text-xs text-gray-400 uppercase mb-2 tracking-wider">Our Mission</h4>
                 <p className="text-sm text-gray-600 leading-relaxed italic">
                   "{config.description || "Building excellence through innovation."}"
                 </p>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`relative mx-auto w-[400px] h-[820px] shadow-2xl rounded-[3.5rem] shrink-0 p-[14px] ${deviceColors.frame} ring-8 ${deviceColors.bezel} transition-all duration-700`}>
      
      {/* Side Hardware Buttons - Volume Left */}
      <div className={`absolute left-[-4px] top-[140px] w-[4px] h-[50px] ${deviceColors.accent} rounded-l-md`}></div>
      <div className={`absolute left-[-4px] top-[200px] w-[4px] h-[50px] ${deviceColors.accent} rounded-l-md`}></div>
      {/* Side Hardware Buttons - Power Right */}
      <div className={`absolute right-[-4px] top-[180px] w-[4px] h-[80px] ${deviceColors.accent} rounded-r-md`}></div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[100] bg-gray-900/90 backdrop-blur text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4">
          <Check className="w-4 h-4 text-green-400" />
          {showToast}
        </div>
      )}

      {/* Screen Area Container */}
      <div className={`relative w-full h-full ${getThemeBg()} overflow-hidden flex flex-col rounded-[2.8rem] z-10 transition-colors duration-500`}>
        
        {/* Status Bar */}
        <div className="absolute top-0 left-0 w-full h-10 px-8 pt-6 flex justify-between items-center z-50 text-[10px] font-bold text-gray-900 pointer-events-none">
          <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3 h-3 rotate-90" />
          </div>
        </div>

        {/* Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full z-[60] flex items-center justify-end px-4 gap-2 border border-white/5">
           <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
           <div className="w-3 h-3 rounded-full bg-gray-900 border border-white/10"></div>
        </div>

        {/* App Header (Hidden during building) */}
        {!isBuilding && (
          <div className="pt-14 pb-3 px-5 flex justify-between items-center bg-white/80 backdrop-blur-md shadow-sm z-40 sticky top-0">
            <button className="p-1 hover:bg-gray-100 rounded-lg">
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
              {config.logoUrl ? (
                <img src={config.logoUrl} alt="Logo" className="w-8 h-8 rounded-md object-contain shadow-sm" />
              ) : (
                <div className="w-8 h-8 rounded-md flex items-center justify-center text-white text-[10px] font-bold" style={{ backgroundColor: config.primaryColor }}>
                  {config.logoInitial}
                </div>
              )}
              <span className="font-bold text-gray-800 text-lg tracking-tight truncate max-w-[150px]">{config.name || "My Store"}</span>
            </div>
            <button className="p-1 hover:bg-gray-100 rounded-lg relative" onClick={() => setActiveTab('cart')}>
              <ShoppingBag className="w-6 h-6 text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto mobile-scroll relative flex flex-col no-scrollbar">
          {renderContent()}
        </div>

        {/* Bottom Nav (Hidden during building) */}
        {!isBuilding && (
          <div className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 px-8 pt-5 pb-8 flex justify-between items-center z-40">
              <button onClick={() => setActiveTab('home')} className={`p-1 transition-all ${activeTab === 'home' ? 'scale-110' : 'opacity-40'}`}>
                <Home className="w-7 h-7" style={{ color: activeTab === 'home' ? config.primaryColor : '#1f2937' }} />
              </button>
              <button onClick={() => setActiveTab('search')} className={`p-1 transition-all ${activeTab === 'search' ? 'scale-110' : 'opacity-40'}`}>
                <Search className="w-7 h-7" style={{ color: activeTab === 'search' ? config.primaryColor : '#1f2937' }} />
              </button>
              <button onClick={() => setActiveTab('cart')} className={`p-1 transition-all ${activeTab === 'cart' ? 'scale-110' : 'opacity-40'}`}>
                <ShoppingCart className="w-7 h-7" style={{ color: activeTab === 'cart' ? config.primaryColor : '#1f2937' }} />
              </button>
              <button onClick={() => setActiveTab('profile')} className={`p-1 transition-all ${activeTab === 'profile' ? 'scale-110' : 'opacity-40'}`}>
                <User className="w-7 h-7" style={{ color: activeTab === 'profile' ? config.primaryColor : '#1f2937' }} />
              </button>
          </div>
        )}
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-black/80 rounded-full z-50"></div>
      </div>
    </div>
  );
};