import React, { useState } from 'react';
import { MobilePreview } from './components/MobilePreview';
import { StoreConfig, DemoFlowStep } from './types';
import { Sparkles, ArrowRight, ArrowLeft, Wand2, Smartphone, CheckCircle2, ShoppingBag, Upload, X, Palette, Zap, Apple, Coffee, Laptop } from 'lucide-react';
import { generateStoreBranding } from './services/geminiService';

const CATEGORY_MOCKUPS = [
  {
    id: 'groceries',
    label: 'Groceries',
    icon: Apple,
    name: 'FreshMart',
    tagline: 'Farm fresh produce, delivered daily.',
    description: 'The best local ingredients and household essentials delivered right to your door within minutes.',
    color: '#10b981',
    accent: '#34d399',
    categories: ['Fruits', 'Vegetables', 'Bakery', 'Organic']
  },
  {
    id: 'electronics',
    label: 'Electronics',
    icon: Laptop,
    name: 'VoltTech',
    tagline: 'The future of tech is here.',
    description: 'Discover cutting-edge gadgets, premium accessories, and the latest hardware for the modern digital lifestyle.',
    color: '#3b82f6',
    accent: '#60a5fa',
    categories: ['Smartphones', 'Laptops', 'Audio', 'Gaming']
  },
  {
    id: 'dairy',
    label: 'Dairy',
    icon: Coffee,
    name: 'PureMilk Co.',
    tagline: 'Creamy, local, and organic.',
    description: 'Premium dairy products sourced directly from award-winning local farms. Taste the difference of pure quality.',
    color: '#6366f1',
    accent: '#818cf8',
    categories: ['Milk', 'Cheese', 'Yogurt', 'Butter']
  },
  {
    id: 'catering',
    label: 'Catering',
    icon: Zap,
    name: 'EliteEats',
    tagline: 'Events redefined through taste.',
    description: 'Professional catering services for weddings, corporate events, and private parties. Exquisite menus tailored to you.',
    color: '#f59e0b',
    accent: '#fbbf24',
    categories: ['Appetizers', 'Main Course', 'Desserts', 'Beverages']
  }
];

const THEMES = [
  { id: 'modern', label: 'Modern Dark', color: '#1e293b' },
  { id: 'vibrant', label: 'Vibrant Light', color: '#ec4899' },
  { id: 'nature', label: 'Nature Teal', color: '#0f766e' },
  { id: 'classic', label: 'Classic White', color: '#64748b' }
] as const;

const App: React.FC = () => {
  const [flowStep, setFlowStep] = useState<DemoFlowStep>('intro');
  const [storeConfig, setStoreConfig] = useState<StoreConfig>({
    name: "",
    description: "",
    tagline: "",
    primaryColor: "#4f46e5",
    accentColor: "#ec4899",
    logoInitial: "A",
    categories: [],
    deviceColor: 'black',
    theme: 'modern'
  });

  const [isAILoading, setIsAILoading] = useState(false);

  const startDemo = () => setFlowStep('step-name');

  const selectMockup = (mockup: typeof CATEGORY_MOCKUPS[0]) => {
    setStoreConfig(prev => ({
      ...prev,
      name: mockup.name,
      tagline: mockup.tagline,
      description: mockup.description,
      primaryColor: mockup.color,
      accentColor: mockup.accent,
      logoInitial: mockup.name[0],
      categories: mockup.categories
    }));
    setFlowStep('step-desc');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStoreConfig(prev => ({ ...prev, logoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBuild = async () => {
    if (!storeConfig.name || !storeConfig.description.trim()) return;
    setFlowStep('building');
    setIsAILoading(true);
    
    try {
      // Simulate building process for demo impact
      await new Promise(r => setTimeout(r, 4000));
      setFlowStep('preview');
    } catch (e) {
      setFlowStep('preview');
    } finally {
      setIsAILoading(false);
    }
  };

  const renderCurrentStep = () => {
    switch (flowStep) {
      case 'intro':
        return (
          <div className="max-w-2xl text-center animate-in zoom-in duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold mb-6 border border-indigo-100">
              <Sparkles className="w-4 h-4" />
              <span>Next-Gen App Builder</span>
            </div>
            <h1 className="text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Instant E-Commerce for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Every Business</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg mx-auto leading-relaxed">
              Experience the power of automated design. Pick a category or build from scratch in seconds.
            </p>
            <button 
              onClick={startDemo}
              className="group bg-slate-900 hover:bg-slate-800 text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 mx-auto transition-all shadow-xl shadow-slate-200"
            >
              Start Building 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        );

      case 'step-name':
        return (
          <div className="w-full max-w-2xl animate-in slide-in-from-right-10 duration-500">
            <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-indigo-50">
              <span className="text-indigo-600 font-bold mb-4 block text-sm uppercase tracking-widest">Select Category</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Choose a business type</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {CATEGORY_MOCKUPS.map((mock) => (
                  <button 
                    key={mock.id}
                    onClick={() => selectMockup(mock)}
                    className="flex flex-col items-center gap-4 p-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] hover:border-indigo-500 hover:bg-white transition-all group"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <mock.icon className="w-8 h-8 text-indigo-600" />
                    </div>
                    <span className="font-bold text-slate-700">{mock.label}</span>
                  </button>
                ))}
              </div>

              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center"><span className="bg-white px-4 text-sm font-medium text-slate-400">Or custom name</span></div>
              </div>

              <div className="space-y-6">
                <input 
                  type="text"
                  placeholder="Enter custom business name..."
                  value={storeConfig.name}
                  onChange={(e) => setStoreConfig(prev => ({ ...prev, name: e.target.value, logoInitial: e.target.value[0] || 'A' }))}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-xl font-semibold outline-none focus:border-indigo-500 focus:bg-white transition-all"
                />
                <div className="flex justify-between items-center">
                  <button onClick={() => setFlowStep('intro')} className="text-slate-400 font-semibold flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Back</button>
                  <button 
                    disabled={!storeConfig.name.trim()}
                    onClick={() => setFlowStep('step-desc')}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all active:scale-95"
                  >
                    Next Step <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'step-desc':
        return (
          <div className="w-full max-w-xl animate-in slide-in-from-right-10 duration-500">
            <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-indigo-50">
              <span className="text-indigo-600 font-bold mb-4 block text-sm uppercase tracking-widest">Final Details</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Brand your app</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">
                    Business Description <span className="text-red-500">*</span>
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Brief description of what you offer..."
                    value={storeConfig.description}
                    onChange={(e) => setStoreConfig(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-lg font-medium outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none"
                  />
                </div>

                <div>
                   <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">Brand Logo (Optional)</label>
                   <div className="flex items-center gap-4">
                      <label className="flex-1 cursor-pointer bg-slate-50 border-2 border-dashed border-slate-200 hover:border-indigo-500 hover:bg-white rounded-2xl p-4 flex items-center justify-center gap-2 transition-all group">
                         <Upload className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" />
                         <span className="font-bold text-slate-500 group-hover:text-indigo-600">Upload Logo</span>
                         <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                      </label>
                      {storeConfig.logoUrl && (
                        <div className="relative group">
                           <img src={storeConfig.logoUrl} className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md" />
                           <button onClick={() => setStoreConfig(p => ({...p, logoUrl: undefined}))} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3"/></button>
                        </div>
                      )}
                   </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button onClick={() => setFlowStep('step-name')} className="text-slate-400 font-semibold flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Back</button>
                  <button 
                    disabled={!storeConfig.description.trim()}
                    onClick={handleBuild}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all active:scale-95"
                  >
                    Build My App <Wand2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-x-hidden text-slate-900 font-sans flex flex-col items-center justify-center p-6">
      
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-100/50 rounded-full blur-[120px]"></div>
      </div>

      <header className="fixed top-8 left-8 z-50 flex items-center gap-3">
        <div className="bg-black text-white p-2.5 rounded-xl shadow-lg">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">AppCraft AI</h1>
      </header>

      <div className="relative z-10 w-full max-w-[1400px] flex flex-col items-center">
        {(flowStep === 'intro' || flowStep === 'step-name' || flowStep === 'step-desc') && renderCurrentStep()}

        {(flowStep === 'building' || flowStep === 'preview') && (
          <div className="flex flex-col xl:flex-row items-center justify-center gap-12 xl:gap-24 animate-in slide-in-from-bottom-10 duration-700 w-full">
            
            <div className="flex-1 max-w-xl space-y-12 order-2 xl:order-1">
              <div className="space-y-8">
                <div className={`flex items-center gap-6 transition-all duration-500 ${flowStep === 'building' ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${flowStep === 'preview' ? 'bg-green-500' : 'bg-indigo-600 animate-pulse'}`}>
                    {flowStep === 'preview' ? <CheckCircle2 className="w-8 h-8 text-white" /> : <Palette className="w-8 h-8 text-white" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">Theme Integration</h3>
                    <p className="text-slate-500">Applying visual language and layout.</p>
                  </div>
                </div>

                <div className={`flex items-center gap-6 transition-all duration-500 ${flowStep === 'preview' ? 'opacity-100' : 'opacity-40 translate-x-4'}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${flowStep === 'preview' ? 'bg-green-500' : 'bg-slate-300'}`}>
                    {flowStep === 'preview' ? <CheckCircle2 className="w-8 h-8 text-white" /> : <Smartphone className="w-8 h-8 text-white" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">Final Preview</h3>
                    <p className="text-slate-500">Your store is now fully responsive.</p>
                  </div>
                </div>
              </div>

              {flowStep === 'preview' && (
                <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 space-y-6 animate-in slide-in-from-top-4 duration-700">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2">
                    <Palette className="w-5 h-5 text-indigo-600" /> Choose App Theme
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {THEMES.map(theme => (
                      <button 
                        key={theme.id}
                        onClick={() => setStoreConfig(prev => ({ ...prev, theme: theme.id }))}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${storeConfig.theme === theme.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'}`}
                      >
                        <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: theme.color }} />
                        <span className="text-sm font-bold text-slate-700">{theme.label}</span>
                      </button>
                    ))}
                  </div>
                  <button onClick={() => window.location.reload()} className="w-full py-4 text-slate-400 font-bold hover:text-slate-900 transition-colors flex items-center justify-center gap-2">
                    <ArrowLeft className="w-5 h-5" /> Start Over
                  </button>
                </div>
              )}
            </div>

            <div className="flex-none relative order-1 xl:order-2">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[80%] bg-indigo-500/10 blur-[100px] -z-10 rounded-full"></div>
              <MobilePreview config={storeConfig} isBuilding={flowStep === 'building'} />
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default App;