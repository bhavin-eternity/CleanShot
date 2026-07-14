import React from 'react';
import { Trash2, Archive, Loader2 } from 'lucide-react';
import ImageCard from './ImageCard';
import { strings } from '../utils/strings';

export default function ImageList({ 
  items, 
  onRemoveItem, 
  onDownloadItem, 
  onClearAll, 
  onDownloadAllZip,
  isProcessing 
}) {
  if (items.length === 0) return null;

  // Filter completed and clean files that have downloadable blobs
  const completedItems = items.filter(item => item.status === 'complete' || item.status === 'clean');
  const hasDownloadable = completedItems.length > 0;
  
  return (
    <div className="w-full flex flex-col gap-6">
      
      {/* Batch Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-100/80 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-xs font-bold text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20">
            {items.length}
          </span>
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            {items.length === 1 ? '1 Photo Loaded' : `${items.length} Photos Loaded`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Clear All button */}
          <button
            onClick={onClearAll}
            disabled={isProcessing}
            className="flex items-center justify-center gap-1.5 py-2 px-4 text-xs font-bold text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 rounded-xl transition-all disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            {strings.clearAll}
          </button>

          {/* Zip Download button (visible if > 1 items are complete) */}
          {items.length > 1 && hasDownloadable && (
            <button
              onClick={onDownloadAllZip}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-all select-none hover:scale-[1.02] active:scale-[0.98]"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Archive className="h-4 w-4" />
              )}
              {strings.downloadAllZip.replace('{count}', completedItems.length)}
            </button>
          )}
        </div>
      </div>

      {/* Grid List of ImageCards */}
      <div className="flex flex-col gap-4">
        {items.map((item, index) => (
          <ImageCard
            key={item.id || index}
            item={item}
            onRemove={() => onRemoveItem(index)}
            onDownload={() => onDownloadItem(index)}
          />
        ))}
      </div>
    </div>
  );
}
