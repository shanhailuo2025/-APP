import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { AnalysisStatus } from '../types';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  status: AnalysisStatus;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onFileSelect, status }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDivClick = () => {
    if (status !== AnalysisStatus.ANALYZING) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  const isDisabled = status === AnalysisStatus.ANALYZING;

  return (
    <div className="w-full max-w-md mx-auto">
      <div 
        onClick={handleDivClick}
        className={`
          relative border-2 border-dashed rounded-xl p-10 text-center transition-all duration-300 cursor-pointer group
          ${isDisabled ? 'border-slate-700 bg-slate-900/50 cursor-not-allowed opacity-50' : 'border-slate-600 hover:border-amber-500/70 hover:bg-slate-800/50'}
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
          disabled={isDisabled}
        />
        
        <div className="flex flex-col items-center justify-center gap-4">
          <div className={`p-4 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors ${isDisabled ? '' : 'group-hover:scale-110 duration-300'}`}>
            <Upload className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-serif text-slate-200 mb-2">Upload Photo</h3>
            <p className="text-sm text-slate-400 max-w-xs mx-auto">
              Share a clear image of your <span className="text-amber-300">Face</span> or <span className="text-amber-300">Palm</span>.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-widest mt-2">
            <ImageIcon className="w-3 h-3" />
            <span>JPG • PNG • WEBP</span>
          </div>
        </div>

        {/* Decorative corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-500/30 rounded-tl-lg"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-500/30 rounded-tr-lg"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-500/30 rounded-bl-lg"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-500/30 rounded-br-lg"></div>
      </div>
    </div>
  );
};

export default UploadArea;
