import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
          MysticLens
        </h1>
        <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />
      </div>
      <p className="text-slate-400 font-light text-lg tracking-wider">
        East-West Metaphysics Fusion
      </p>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-4 rounded-full opacity-50"></div>
    </header>
  );
};

export default Header;
