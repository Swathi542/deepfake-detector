
import React, { useState, useEffect } from 'react';
import { MediaType } from '../types';

interface ProcessingStageProps {
  mediaType: MediaType;
  file: File;
}

const ProcessingStage: React.FC<ProcessingStageProps> = ({ mediaType, file }) => {
  const [progress, setProgress] = useState(0);
  const [subStage, setSubStage] = useState('Initializing AI Processing Layer...');

  useEffect(() => {
    const stages = [
      'Preprocessing Media...',
      'Feature Extraction (CNN)...',
      'Contextual Analysis (Transformer)...',
      'Anomaly Detection Pipeline...',
      'Final Classification Model...',
      'Compiling Report...'
    ];

    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + 1;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        
        // Update sub-stage text based on progress
        const stageIndex = Math.floor((next / 100) * stages.length);
        if (stages[stageIndex]) setSubStage(stages[stageIndex]);
        
        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">AI Processing Layer</h2>
          <p className="text-slate-400">Deep neural network analysis in progress...</p>
        </div>
        <div className="flex items-center space-x-2 text-blue-400 font-mono">
          <span className="animate-pulse">●</span>
          <span>COMPUTING</span>
        </div>
      </div>

      <div className="relative aspect-video bg-slate-950 rounded-xl border border-slate-800 overflow-hidden mb-8 flex items-center justify-center">
        {/* Animated Grid lines for tech effect */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
        
        <div className="relative z-10 text-center space-y-4">
          <div className="relative w-24 h-24 mx-auto">
             <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
             <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 animate-spin" style={{ animationDuration: '2s' }}></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <i className={`fas ${mediaType === MediaType.IMAGE ? 'fa-image' : mediaType === MediaType.VIDEO ? 'fa-video' : 'fa-music'} text-3xl text-blue-400`}></i>
             </div>
          </div>
          
          <div className="space-y-1">
            <p className="font-mono text-sm text-blue-400 uppercase tracking-tighter">{subStage}</p>
            <p className="text-4xl font-bold font-mono">{progress}%</p>
          </div>
        </div>

        {/* Floating AI Particles effect */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-blue-500/50 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `pulse ${2 + Math.random() * 2}s infinite ${Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(37,99,235,0.5)]" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Active Model</p>
            <p className="text-xs font-mono text-slate-300">ResNet-50 v2 + ViT Base</p>
          </div>
          <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Quantization</p>
            <p className="text-xs font-mono text-slate-300">INT8 (AMD Instinct™)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingStage;
