import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layout, Palette, Code, Sparkles, Globe, Smartphone, MousePointer2, Settings2, ExternalLink, RefreshCw } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Standard way to get API Key in this app
const getApiKey = () => {
  try {
    // @ts-ignore
    return (import.meta.env?.VITE_GEMINI_API_KEY) || 
           (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : "") || 
           "";
  } catch (e) { return ""; }
};

export const WebBuilder: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const [prompt, setPrompt] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);

  const handleBuild = async () => {
    if (!prompt) return;
    setIsBuilding(true);
    setPreview(null);
    setGeneratedCode(null);

    try {
      const apiKey = getApiKey();
      if (apiKey) {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(`Generate a brief HTML/Tailwind CSS structure description for: "${prompt}". Also provide a 1-sentence catchy headline for this site. Output format: HEADLINE: [text] DESCRIPTION: [text]`);
        const response = await result.response;
        const text = response.text();
        
        // Simulate a bit more for UX
        setTimeout(() => {
          setPreview('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800');
          setGeneratedCode(`<!-- AI Generated Component -->\n<div class="max-w-7xl mx-auto p-12 bg-white rounded-3xl shadow-2xl">\n  <h1 class="text-6xl font-black text-indigo-600 mb-8">${text.includes('HEADLINE:') ? text.split('HEADLINE:')[1].split('DESCRIPTION:')[0].trim() : 'Welcome'}</h1>\n  <p class="text-xl text-slate-600 leading-relaxed font-sans">\n    ${text.includes('DESCRIPTION:') ? text.split('DESCRIPTION:')[1].trim() : prompt}\n  </p>\n</div>`);
          setIsBuilding(false);
        }, 2000);
      } else {
        // Fallback for no API key
        setTimeout(() => {
          setPreview('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800');
          setGeneratedCode(`<!-- Demo Component -->\n<div class="p-8 bg-indigo-50 rounded-2xl">\n  <h1 class="text-2xl font-bold">Generated Website for: ${prompt}</h1>\n  <p>Please provide an API key for a real AI generation.</p>\n</div>`);
          setIsBuilding(false);
        }, 3000);
      }
    } catch (error) {
      console.error("WebBuilder Error:", error);
      setIsBuilding(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`p-8 rounded-[3rem] border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600">
                <Layout className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold font-moul">AI Website Builder</h2>
              <p className="text-slate-500 dark:text-slate-400 font-sans">
                គ្រាន់តែប្រាប់ពីប្រភេទវេបសាយដែលអ្នកចង់បាន AI នឹងរចនាវាជូនអ្នកភ្លាមៗ!
              </p>
            </div>

            <div className="space-y-4">
              <textarea 
                placeholder="ឧទាហរណ៍៖ បង្កើតវេបសាយលក់កាហ្វេ បែបទំនើប និងមានទំព័រទាក់ទងយើង..."
                className="w-full h-40 bg-slate-50 dark:bg-slate-800 border-none rounded-[2rem] p-6 text-base focus:ring-4 focus:ring-indigo-500/20 font-sans outline-none transition-all resize-none shadow-inner"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button 
                onClick={handleBuild}
                disabled={isBuilding || !prompt}
                className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/20 active:scale-95 disabled:opacity-50 transition-all"
              >
                {isBuilding ? (
                  <>
                    <RefreshCw className="w-6 h-6 animate-spin text-yellow-400" />
                    <span>កំពុងរចនាវេបសាយ...</span>
                  </>
                ) : (
                  <>
                    <Palette className="w-6 h-6" />
                    <span>ចាប់ផ្តើមបង្កើត</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-slate-400" />
                <span className="text-xs font-bold">Responsive Design</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" />
                <span className="text-xs font-bold">SEO Optimized</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className={`aspect-[4/3] rounded-[2.5rem] border-2 border-dashed flex flex-col items-center justify-center overflow-hidden bg-slate-50/50 dark:bg-slate-800/30 ${isBuilding ? 'border-indigo-400' : 'border-slate-200 dark:border-slate-800'}`}>
              {isBuilding ? (
                <div className="text-center space-y-4">
                  <div className="flex gap-2 justify-center">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                  </div>
                  <p className="text-xs text-slate-400 font-sans tracking-widest uppercase">Generating components...</p>
                </div>
              ) : preview ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full flex flex-col"
                >
                  <div className="flex-1 bg-white dark:bg-slate-900 p-4 overflow-y-auto font-mono text-[10px] text-indigo-600">
                    <pre className="whitespace-pre-wrap">{generatedCode}</pre>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="p-4 bg-white text-black rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all">
                      <ExternalLink className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setPreview(null)}
                      className="p-4 bg-white text-black rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
                    >
                      <RefreshCw className="w-6 h-6" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center space-y-4 text-slate-300 dark:text-slate-700">
                  <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <MousePointer2 className="w-10 h-10 opacity-20" />
                  </div>
                  <p className="text-sm font-sans italic">រង់ចាំការរចនា...</p>
                </div>
              )}
            </div>
            
            <div className="absolute -bottom-6 -right-6 p-6 bg-slate-900 text-white rounded-3xl shadow-2xl border border-white/10 hidden md:block">
              <div className="flex items-center gap-3">
                <Settings2 className="w-5 h-5 text-indigo-400" />
                <div>
                  <div className="text-xs font-bold">Customizable</div>
                  <div className="text-[10px] text-slate-400 font-sans">Full source code access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
