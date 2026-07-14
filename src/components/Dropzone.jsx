import React, { useState, useRef } from 'react';
import { UploadCloud, ShieldCheck } from 'lucide-react';
import { strings } from '../utils/strings';

export default function Dropzone({ onFilesSelected, isProcessing }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (isProcessing) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e) => {
    if (isProcessing) return;
    
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
    }
  };

  const onButtonClick = () => {
    if (isProcessing) return;
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
        className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-300 min-h-[220px] ${
          isDragActive 
            ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20" 
            : "border-slate-300 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-900/30"
        } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300 mb-4 shadow-sm">
          <UploadCloud className="h-6 w-6" />
        </div>

        <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
          {isDragActive ? strings.dropzoneActive : strings.dropzoneIdle}
        </p>
        
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {strings.supportNote}
        </p>
      </div>

      {/* Trust Proposition Box */}
      <div className="flex items-start gap-3 rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/20 p-4 border border-emerald-100/50 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 shadow-sm animate-pulse-slow">
        <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Privacy Guarantee</p>
          <p className="text-sm font-medium">
            {strings.privacyPromise}
          </p>
        </div>
      </div>
    </div>
  );
}
