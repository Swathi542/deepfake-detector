
import React, { useState, useEffect } from 'react';

interface HardwareMonitorProps {
  isActive: boolean;
}

const HardwareMonitor: React.FC<HardwareMonitorProps> = ({ isActive }) => {
  const [stats, setStats] = useState({
    cpu: 12,
    gpu: 4,
    temp: 42,
    vram: 2.1
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        cpu: isActive ? 65 + Math.random() * 15 : 10 + Math.random() * 5,
        gpu: isActive ? 88 + Math.random() * 8 : 2 + Math.random() * 3,
        temp: isActive ? 65 + Math.random() * 10 : 38 + Math.random() * 4,
        vram: isActive ? 12.4 + Math.random() : 1.2 + Math.random() * 0.5
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      <div className="p-4 border-b border-slate-800 bg-slate-800/30 flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Hardware Acceleration Layer</h3>
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg" alt="AMD" className="h-4 invert" />
      </div>
      
      <div className="p-6 space-y-6">
        {/* CPU */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">AMD EPYC™ 9754</span>
            <span className={isActive ? 'text-blue-400' : 'text-slate-500'}>{stats.cpu.toFixed(0)}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 transition-all duration-1000"
              style={{ width: `${stats.cpu}%` }}
            ></div>
          </div>
        </div>

        {/* GPU */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">AMD Instinct™ MI300X</span>
            <span className={isActive ? 'text-orange-400' : 'text-slate-500'}>{stats.gpu.toFixed(0)}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-1000 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
              style={{ width: `${stats.gpu}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 bg-slate-800/30 rounded-lg text-center">
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter mb-1">Core Temp</p>
            <p className="font-mono text-sm text-slate-200">{stats.temp.toFixed(1)}°C</p>
          </div>
          <div className="p-3 bg-slate-800/30 rounded-lg text-center">
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter mb-1">VRAM Usage</p>
            <p className="font-mono text-sm text-slate-200">{stats.vram.toFixed(1)} GB</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HardwareMonitor;
