import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldAlert, FileText, Download, Share2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ForensicView: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [analysis, setAnalysis] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const originalImg = "https://picsum.photos/seed/original/800/600";
  const stolenImg = "https://picsum.photos/seed/stolen/800/600?grayscale";

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysis("");
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const model = "gemini-3-flash-preview";
      
      const prompt = `Perform a forensic media analysis on a suspected violation. 
      Original Asset: High-resolution corporate branding.
      Suspected Asset: Grayscale derivative found on unauthorized domain.
      
      Provide a structured report in a secure terminal style. Include:
      1. THREAT_LEVEL (CRITICAL/HIGH/MEDIUM/LOW)
      2. SIMILARITY_INDEX (percentage)
      3. METADATA_ANOMALIES
      4. RECOMMENDED_ACTION
      
      Keep it concise and technical.`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      const text = response.text || "Analysis failed. Please retry.";
      
      // Simulate typing effect
      let currentText = "";
      const words = text.split(" ");
      for (let i = 0; i < words.length; i++) {
        currentText += words[i] + " ";
        setAnalysis(currentText);
        await new Promise(r => setTimeout(r, 30));
      }
    } catch (error) {
      setAnalysis("> ERROR: SECURE_LINK_FAILURE\n> FAILED TO CONNECT TO FORENSIC_ENGINE\n> PLEASE CHECK API_CREDENTIALS");
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    runAnalysis();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      {/* Image Comparison Slider */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tight text-slate-900 dark:text-white">
            <ShieldAlert className="text-red-600 dark:text-red-500" size={20} />
            Violation Analysis: Asset_ID_992
          </h3>
          <div className="flex gap-2">
            <button className="p-2 theme-panel rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all text-slate-grey dark:text-neutral-400 border-neutral-200 dark:border-neutral-800"><Download size={16} /></button>
            <button className="p-2 theme-panel rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all text-slate-grey dark:text-neutral-400 border-neutral-200 dark:border-neutral-800"><Share2 size={16} /></button>
          </div>
        </div>

        <div 
          ref={containerRef}
          className="relative aspect-video rounded-2xl overflow-hidden theme-panel border border-neutral-200 dark:border-neutral-800 cursor-col-resize select-none"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleMove}
        >
          {/* Stolen Image (Background) */}
          <img 
            src={stolenImg} 
            alt="Stolen" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Original Image (Foreground with Clip) */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img 
              src={originalImg} 
              alt="Original" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-forest dark:bg-volt shadow-sm z-20"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full theme-panel border border-forest/50 dark:border-volt flex items-center justify-center shadow-lg">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-3 bg-forest dark:bg-volt" />
                <div className="w-0.5 h-3 bg-forest dark:bg-volt" />
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 rounded-full text-[10px] font-bold uppercase tracking-widest z-30 text-slate-900 dark:text-volt">Original</div>
          <div className="absolute bottom-4 right-4 px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 rounded-full text-[10px] font-bold uppercase tracking-widest z-30 text-slate-900 dark:text-volt">Suspected Violation</div>
        </div>
      </div>

      {/* Forensic Report Terminal */}
      <div className="flex flex-col gap-4">
        <div className="glass-effect rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex flex-col h-full shadow-2xl">
          {/* Header */}
          <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-white/50 dark:bg-neutral-900/50">
            <h3 className="text-sm font-bold flex items-center gap-3 uppercase tracking-[0.2em] text-slate-900 dark:text-white">
              <div className="w-1 h-6 bg-volt rounded-full" />
              Gemini Forensic Analysis Report
            </h3>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
          </div>
          
          <div className="flex-1 bg-slate-slate p-8 font-mono text-sm relative overflow-y-auto custom-scrollbar min-h-[400px]">
            <div className="flex flex-col gap-1.5">
              {analysis ? (
                analysis.split('\n').map((line, i) => {
                  if (!line.trim()) return <div key={i} className="h-4" />;
                  
                  if (line.startsWith('>') || line.includes('ERROR') || line.includes('INITIALIZING') || line.includes('STANDBY')) {
                    return (
                      <div key={i} className="flex gap-4 opacity-40">
                        <span className="w-8 text-right text-slate-600 select-none">{i + 1}</span>
                        <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">{line}</span>
                      </div>
                    );
                  }
                  
                  if (line.includes(':')) {
                    const [key, ...rest] = line.split(':');
                    return (
                      <div key={i} className="flex gap-4 group">
                        <span className="w-8 text-right text-slate-600 select-none group-hover:text-volt/50 transition-colors">{i + 1}</span>
                        <div className="flex gap-3">
                          <span className="text-volt font-bold shrink-0 min-w-[160px]">{key}:</span>
                          <span className="text-white/90 leading-relaxed">{rest.join(':')}</span>
                        </div>
                      </div>
                    );
                  }
                  
                  return (
                    <div key={i} className="flex gap-4 group">
                      <span className="w-8 text-right text-slate-600 select-none group-hover:text-volt/50 transition-colors">{i + 1}</span>
                      <span className="text-white/80 leading-relaxed">{line}</span>
                    </div>
                  );
                })
              ) : (
                <div className="flex gap-4 opacity-40">
                  <span className="w-8 text-right text-slate-600 select-none">1</span>
                  <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em] animate-pulse">
                    {isAnalyzing ? "> INITIALIZING_FORENSIC_ENGINE..." : "> SYSTEM_STANDBY"}
                  </span>
                </div>
              )}
              {isAnalyzing && (
                <div className="flex gap-4 mt-2">
                  <span className="w-8 text-right text-slate-600 select-none">...</span>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-volt animate-pulse" />
                    <span className="text-[10px] text-volt/50 uppercase tracking-[0.2em]">Processing_Data_Stream...</span>
                  </div>
                </div>
              )}
            </div>

            {!isAnalyzing && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={runAnalysis}
                className="mt-8 px-5 py-2.5 bg-white/5 dark:bg-white/10 border border-white/10 rounded-lg hover:bg-volt hover:text-black transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-white group"
              >
                <FileText size={14} className="group-hover:rotate-12 transition-transform" /> 
                Re-Run Diagnostics
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForensicView;
