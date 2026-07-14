import React, { useEffect, useState } from 'react';
import { Share2, X, Archive, AlertTriangle } from 'lucide-react';
import { strings } from '../utils/strings';

export default function ShareModal({ blob, filename, isZip, onClose }) {
  const [previewUrl, setPreviewUrl] = useState('');
  const [canShare, setCanShare] = useState(false);
  const [shareError, setShareError] = useState(false);

  useEffect(() => {
    // Generate object URL for the preview image
    let url = '';
    if (!isZip && blob) {
      url = URL.createObjectURL(blob);
      setPreviewUrl(url);
    }

    // Check if the Web Share API supports file sharing
    if (navigator.share && navigator.canShare) {
      const fileToShare = new File([blob], filename, { type: blob.type });
      try {
        if (navigator.canShare({ files: [fileToShare] })) {
          setCanShare(true);
        }
      } catch (err) {
        console.warn("navigator.canShare check failed:", err);
      }
    }

    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [blob, filename, isZip]);

  const handleShare = async () => {
    if (!blob) return;
    
    const fileToShare = new File([blob], filename, { type: blob.type });
    try {
      setShareError(false);
      await navigator.share({
        files: [fileToShare],
        title: isZip ? strings.tmaZipDownloadTitle : strings.tmaDownloadTitle,
        text: isZip ? 'Here are your cleaned photos!' : 'Here is your cleaned photo!'
      });
    } catch (err) {
      console.error("Web Share failed:", err);
      // Don't show error if user cancelled sharing
      if (err.name !== 'AbortError') {
        setShareError(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel w-full max-w-sm rounded-2xl p-6 flex flex-col items-center gap-4 text-center shadow-2xl relative">
        
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          {isZip ? strings.tmaZipDownloadTitle : strings.tmaDownloadTitle}
        </h3>

        {/* Visual Content (Image Preview or ZIP icon) */}
        {!isZip && previewUrl ? (
          <div className="w-40 h-40 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-md">
            <img 
              src={previewUrl} 
              alt="Cleaned Preview" 
              className="object-contain w-full h-full"
            />
          </div>
        ) : (
          <div className="h-24 w-24 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-inner">
            <Archive className="h-10 w-10 animate-bounce" />
          </div>
        )}

        {/* Instructions */}
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
          {isZip ? strings.tmaZipDownloadInstructions : strings.tmaDownloadInstructions}
        </p>

        {/* Sharing status error */}
        {shareError && (
          <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-left text-[11px] font-semibold border border-rose-100 dark:border-rose-900/30">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Could not open system share. Try long-pressing the image instead.</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 w-full mt-2">
          {canShare ? (
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-500/10 hover:shadow-sky-500/20 transition-all select-none hover:scale-[1.02] active:scale-[0.98]"
            >
              <Share2 className="h-4 w-4" />
              {strings.shareAction}
            </button>
          ) : (
            <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-amber-800 dark:text-amber-400 rounded-xl text-[10px] font-semibold leading-relaxed">
              {strings.shareUnsupported}
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-all"
          >
            {strings.closeAction}
          </button>
        </div>

      </div>
    </div>
  );
}
