import React, { useState } from 'react';
import Header from './components/Header';
import UploadArea from './components/UploadArea';
import ReadingDisplay from './components/ReadingDisplay';
import { analyzeImage } from './services/geminiService';
import { AnalysisStatus, ImageFile } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [currentImage, setCurrentImage] = useState<ImageFile | null>(null);
  const [reading, setReading] = useState<string>("");

  const handleFileSelect = async (file: File) => {
    // Create preview URL
    const previewUrl = URL.createObjectURL(file);
    setCurrentImage({ file, previewUrl });
    
    // Start Analysis
    setStatus(AnalysisStatus.ANALYZING);
    setReading("");

    try {
      const result = await analyzeImage(file);
      setReading(result);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setCurrentImage(null);
    setReading("");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-fixed text-slate-200 selection:bg-amber-500/30 selection:text-amber-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <Header />
        
        <main className="flex flex-col items-center">
          {/* Only show upload when Idle or analyzing (and no result yet to keep layout clean, but we might want to hide it completely when analyzing) */}
          {status === AnalysisStatus.IDLE && (
            <div className="w-full animate-in fade-in duration-500">
              <UploadArea onFileSelect={handleFileSelect} status={status} />
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto opacity-70">
                <div className="p-4 border border-slate-800 rounded-lg text-center">
                  <div className="text-amber-500 font-serif text-xl mb-2">Wu Xing</div>
                  <p className="text-sm text-slate-400">Analysis of Five Elements balance in your features.</p>
                </div>
                <div className="p-4 border border-slate-800 rounded-lg text-center">
                  <div className="text-purple-400 font-serif text-xl mb-2">Astrology</div>
                  <p className="text-sm text-slate-400">Planetary mounts and zodiac influences on your palm.</p>
                </div>
                <div className="p-4 border border-slate-800 rounded-lg text-center">
                  <div className="text-amber-500 font-serif text-xl mb-2">Physiognomy</div>
                  <p className="text-sm text-slate-400">Traditional Eastern face reading (12 Houses).</p>
                </div>
              </div>
            </div>
          )}

          {(status === AnalysisStatus.ANALYZING || status === AnalysisStatus.COMPLETE || status === AnalysisStatus.ERROR) && (
            <ReadingDisplay 
              reading={reading} 
              status={status} 
              previewUrl={currentImage?.previewUrl || null}
              onReset={handleReset}
            />
          )}
        </main>
        
        <footer className="mt-20 text-center text-slate-600 text-xs">
           <p>© {new Date().getFullYear()} MysticLens. For entertainment purposes only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
