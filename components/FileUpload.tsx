
import React, { useState, useRef } from 'react';
import { MediaType } from '../types';

interface FileUploadProps {
  onFileSelect: (file: File, type: MediaType) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    let type = MediaType.IMAGE;
    if (file.type.startsWith('video/')) type = MediaType.VIDEO;
    if (file.type.startsWith('audio/')) type = MediaType.AUDIO;
    onFileSelect(file, type);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-bold mb-2">Frontend Layer: Media Acquisition</h2>
        <p className="text-slate-400 mb-8">Upload source media for deepfake analysis or forensic verification.</p>
        
        <div 
          className={`relative border-2 border-dashed rounded-xl p-12 transition-all duration-300 text-center ${
            dragActive ? 'border-blue-500 bg-blue-500/10 scale-[1.01]' : 'border-slate-700 hover:border-slate-500 bg-slate-900/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden" 
            accept="image/*,video/*,audio/*"
            onChange={handleChange}
          />
          
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-slate-700 transition-colors">
              <i className="fas fa-cloud-arrow-up text-2xl text-blue-400"></i>
            </div>
            <p className="text-lg font-medium text-slate-200 mb-2">Drag & Drop file here</p>
            <p className="text-sm text-slate-500 mb-6">Supported: JPG, PNG, MP4, MP3, WAV (Max 50MB)</p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              Browse Files
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800 text-center">
            <i className="fas fa-image text-blue-400 mb-2"></i>
            <p className="text-xs font-semibold text-slate-400 uppercase">Image Analysis</p>
          </div>
          <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800 text-center">
            <i className="fas fa-video text-purple-400 mb-2"></i>
            <p className="text-xs font-semibold text-slate-400 uppercase">Video Forensic</p>
          </div>
          <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800 text-center">
            <i className="fas fa-microphone text-orange-400 mb-2"></i>
            <p className="text-xs font-semibold text-slate-400 uppercase">Voice Biometry</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
