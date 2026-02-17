
import React from 'react';
import { AnalysisResult, MediaType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result, onReset }) => {
  const chartData = [
    { name: 'Confidence', value: result.confidence },
    { name: 'Uncertainty', value: 100 - result.confidence },
  ];

  const COLORS = [result.isFake ? '#ef4444' : '#22c55e', '#1e293b'];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl animate-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold">Authenticity Result</h2>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${result.isFake ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-green-500/20 text-green-500 border border-green-500/30'}`}>
              REPORT_FINALIZED
            </span>
          </div>
          <p className="text-slate-400">Forensic analysis concluded. Classification complete.</p>
        </div>
        
        <button 
          onClick={onReset}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
        >
          <i className="fas fa-rotate-left"></i>
          <span>New Analysis</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Visual Verdict */}
        <div className="relative p-6 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col items-center justify-center text-center">
           <div className={`absolute top-0 left-0 w-1 h-full ${result.isFake ? 'bg-red-500' : 'bg-green-500'}`}></div>
           
           <div className="h-48 w-48 mb-4 relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={chartData}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                   stroke="none"
                 >
                   {chartData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-3xl font-bold font-mono">{result.confidence}%</span>
               <span className="text-[10px] uppercase text-slate-500">Confidence</span>
             </div>
           </div>

           <h3 className={`text-4xl font-black uppercase tracking-tighter mb-2 ${result.isFake ? 'text-red-500' : 'text-green-500'}`}>
             {result.isFake ? 'Deepfake Detected' : 'Authentic Media'}
           </h3>
           <p className="text-sm text-slate-400 max-w-xs">
             High-probability {result.isFake ? 'manipulation' : 'integrity'} detected across {result.metadata.mediaType} layers.
           </p>
        </div>

        {/* Detailed Logic */}
        <div className="space-y-6">
          <div className="p-5 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Analysis Reasoning</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {result.reasoning}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Detected Artifacts</h4>
            <div className="flex flex-wrap gap-2">
              {result.detectedArtifacts.map((artifact, i) => (
                <span key={i} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-blue-400 border border-slate-700">
                  {artifact}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center">
          <i className="fas fa-file-lines mr-2"></i>
          Forensic Metadata
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-[10px] text-slate-600 uppercase mb-1">Source File</p>
            <p className="text-xs font-mono text-slate-300 truncate">{result.metadata.fileName}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-600 uppercase mb-1">Payload Size</p>
            <p className="text-xs font-mono text-slate-300">{result.metadata.fileSize}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-600 uppercase mb-1">Compute Time</p>
            <p className="text-xs font-mono text-slate-300">{result.metadata.processingTime}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-600 uppercase mb-1">Kernel Hash</p>
            <p className="text-xs font-mono text-slate-300">0xAE5...9F</p>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-slate-800 flex justify-end">
          <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-semibold">
            <i className="fas fa-download"></i>
            <span>Download PDF Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResultView;
