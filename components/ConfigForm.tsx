import React, { useState } from 'react';
import { StoreConfig } from '../types';
import { Wand2, Loader2, Palette, Type, Smartphone, Upload, X } from 'lucide-react';
import { generateStoreBranding } from '../services/geminiService';

interface ConfigFormProps {
  config: StoreConfig;
  setConfig: React.Dispatch<React.SetStateAction<StoreConfig>>;
}

export const ConfigForm: React.FC<ConfigFormProps> = ({ config, setConfig }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [promptInput, setPromptInput] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: value,
      logoInitial: name === 'name' && value.length > 0 ? value[0].toUpperCase() : prev.logoInitial
    }));
  };

  const setDeviceColor = (color: StoreConfig['deviceColor']) => {
    setConfig(prev => ({ ...prev, deviceColor: color }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setConfig((prev) => ({
          ...prev,
          logoUrl: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearLogo = () => {
    setConfig((prev) => ({
      ...prev,
      logoUrl: undefined
    }));
  };

  const handleAIGenerate = async () => {
    if (!config.name) return;
    
    setIsGenerating(true);
    try {
      const result = await generateStoreBranding(config.name, promptInput || config.description);
      
      if (result) {
        setConfig(prev => ({
          ...prev,
          tagline: result.tagline,
          description: result.short_description,
          primaryColor: result.suggested_primary_color,
          accentColor: result.suggested_accent_color,
          categories: result.product_categories
        }));
      }
    } catch (e) {
      console.error("Failed to generate", e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col gap-6 max-w-xl w-full">
      
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create Your App</h2>
        <p className="text-gray-500">
          Enter your business details below, and watch your mobile app come to life instantly on the right.
        </p>
      </div>

      {/* Main AI Input Section */}
      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 space-y-4">
        <div className="flex items-center gap-2 text-indigo-800 font-semibold mb-1">
          <Wand2 className="w-5 h-5" />
          <span>AI Quick Build</span>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
          <input
            type="text"
            name="name"
            value={config.name}
            onChange={handleInputChange}
            placeholder="Ex: Urban Roots, TechNova..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">What do you sell?</label>
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="Ex: Organic skincare products for sensitive skin..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <button
          onClick={handleAIGenerate}
          disabled={!config.name || isGenerating}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating Magic...
            </>
          ) : (
            <>
              <Smartphone className="w-5 h-5" />
              Generate App Preview
            </>
          )}
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-3 text-sm text-gray-400 font-medium">Or customize manually</span>
        </div>
      </div>

      {/* Manual Controls */}
      <div className="space-y-5">
        
        <div>
           <div className="flex items-center gap-2 mb-2 text-gray-700 font-medium">
             <Upload className="w-4 h-4" />
             <span>Store Logo</span>
           </div>
           <div className="flex items-center gap-4">
              <label className="cursor-pointer bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm py-2 px-4 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                <Upload className="w-4 h-4" />
                Upload Logo
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleLogoUpload}
                />
              </label>
              {config.logoUrl && (
                <div className="w-10 h-10 rounded-md border border-gray-200 overflow-hidden relative group shadow-sm bg-gray-50">
                  <img src={config.logoUrl} alt="Logo preview" className="w-full h-full object-contain" />
                  <button 
                    onClick={clearLogo}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                    title="Remove logo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
           </div>
        </div>

        <div>
           <div className="flex items-center gap-2 mb-2 text-gray-700 font-medium">
             <Type className="w-4 h-4" />
             <span>Branding Text</span>
           </div>
           <input
            type="text"
            name="tagline"
            value={config.tagline}
            onChange={handleInputChange}
            placeholder="Hero tagline (e.g. Summer Sale is Live)"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-gray-200 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 text-gray-700 font-medium">
              <Palette className="w-4 h-4" />
              <span>Brand Colors</span>
            </div>
            <div className="flex gap-4 items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
               <div className="flex flex-col items-center gap-1">
                  <input 
                    type="color" 
                    name="primaryColor"
                    value={config.primaryColor}
                    onChange={handleInputChange}
                    className="w-8 h-8 rounded-full cursor-pointer border-0 p-0 overflow-hidden shadow-sm"
                  />
                  <span className="text-[10px] text-gray-500 font-mono">Primary</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                  <input 
                    type="color" 
                    name="accentColor"
                    value={config.accentColor}
                    onChange={handleInputChange}
                    className="w-8 h-8 rounded-full cursor-pointer border-0 p-0 overflow-hidden shadow-sm"
                  />
                  <span className="text-[10px] text-gray-500 font-mono">Accent</span>
               </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2 text-gray-700 font-medium">
              <Smartphone className="w-4 h-4" />
              <span>Device Finish</span>
            </div>
            <div className="flex gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100 justify-center">
               {(['black', 'silver', 'gold', 'midnight'] as const).map(color => (
                 <button
                    key={color}
                    onClick={() => setDeviceColor(color)}
                    className={`w-6 h-6 rounded-full border-2 transition-all shadow-sm ${config.deviceColor === color ? 'border-indigo-500 scale-110' : 'border-transparent opacity-60'}`}
                    style={{ 
                      backgroundColor: color === 'midnight' ? '#000033' : color === 'black' ? '#1a1a1a' : color === 'silver' ? '#e2e8f0' : '#fef3c7'
                    }}
                    title={color.charAt(0).toUpperCase() + color.slice(1)}
                 />
               ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};