import React from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { AnalysisStatus } from '../types';

interface ReadingDisplayProps {
  reading: string;
  status: AnalysisStatus;
  previewUrl: string | null;
  onReset: () => void;
}

const ReadingDisplay: React.FC<ReadingDisplayProps> = ({ reading, status, previewUrl, onReset }) => {
  if (status === AnalysisStatus.IDLE) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Preview Image with Glow */}
      {previewUrl && (
        <div className="flex justify-center mb-8 relative">
          <div className="relative rounded-full p-1 bg-gradient-to-tr from-amber-500/20 via-purple-500/20 to-amber-500/20">
             <img 
               src={previewUrl} 
               alt="Uploaded" 
               className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-slate-800 shadow-[0_0_30px_rgba(251,191,36,0.15)]"
             />
             {status === AnalysisStatus.ANALYZING && (
               <div className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
             )}
          </div>
        </div>
      )}

      {/* Analysis Content */}
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 md:p-10 relative overflow-hidden">
        
        {/* Background Texture/Noise could go here */}
        
        {status === AnalysisStatus.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-500/30 rounded-full animate-ping absolute inset-0"></div>
              <div className="w-16 h-16 border-4 border-t-amber-500 border-r-purple-500 border-b-amber-500 border-l-purple-500 rounded-full animate-spin"></div>
            </div>
            <p className="text-amber-200/80 font-serif text-lg animate-pulse">
              Consulting the stars and the elements...
            </p>
            <p className="text-slate-500 text-sm">
              Analyzing planetary mounts and Wu Xing balance.
            </p>
          </div>
        )}

        {status === AnalysisStatus.ERROR && (
          <div className="text-center py-10">
            <h3 className="text-red-400 font-serif text-xl mb-2">The Mists Are Thick</h3>
            <p className="text-slate-300 mb-6">
              I could not see clearly through the veil. Please try uploading a clearer image.
            </p>
            <button 
              onClick={onReset}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-slate-200 transition-colors flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}

        {status === AnalysisStatus.COMPLETE && (
          <>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-serif text-amber-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> The Master Speaks
              </h2>
              <button 
                onClick={onReset}
                className="text-xs uppercase tracking-widest text-slate-500 hover:text-amber-400 transition-colors flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> New Reading
              </button>
            </div>
            
            <div className="prose prose-invert prose-amber max-w-none reading-scroll max-h-[600px] overflow-y-auto pr-2">
              <div className="whitespace-pre-wrap leading-relaxed text-slate-200 font-light text-lg">
                {reading}
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-700/50 flex justify-center">
              <p className="text-xs text-slate-500 italic">
                * Destiny is written in the stars, but forged by your hands.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReadingDisplay;
