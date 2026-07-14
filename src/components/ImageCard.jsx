import React, { useEffect, useState } from 'react';
import { 
  FileImage, Trash2, CheckCircle2, Download, ExternalLink,
  MapPin, Calendar, Camera, Laptop, HelpCircle
} from 'lucide-react';
import { strings } from '../utils/strings';

// Helper to format file size in KB/MB
function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export default function ImageCard({ item, onRemove, onDownload }) {
  const { file, status, metadata, cleanedBlob, error } = item;
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    // Generate object URL for preview
    // Use original file for preview until cleanedBlob is generated
    const blobToPreview = cleanedBlob || file;
    const url = URL.createObjectURL(blobToPreview);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file, cleanedBlob]);

  // GPS link generator
  const getGoogleMapsLink = (gps) => {
    if (!gps) return '';
    return `https://www.google.com/maps/search/?api=1&query=${gps.latitude},${gps.longitude}`;
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row gap-6 p-5 transition-all duration-300">
      
      {/* Visual Preview column */}
      <div className="w-full md:w-48 shrink-0 flex flex-col gap-3 justify-between items-center md:items-stretch">
        <div className="relative aspect-video md:aspect-square w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-inner group">
          {previewUrl ? (
            <img 
              src={previewUrl} 
              alt={file.name} 
              className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500" 
            />
          ) : (
            <FileImage className="h-10 w-10 text-slate-400 animate-pulse" />
          )}
          
          {/* Status Overlay Badge */}
          <div className="absolute top-2 right-2">
            {status === 'complete' && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
                <CheckCircle2 className="h-4 w-4" />
              </span>
            )}
          </div>
        </div>

        {/* File size & Name info */}
        <div className="text-center md:text-left min-w-0">
          <p className="font-semibold text-sm text-slate-800 dark:text-slate-200 truncate" title={file.name}>
            {file.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {formatBytes(file.size)} • {file.type.split('/')[1]?.toUpperCase() || 'IMAGE'}
          </p>
        </div>

        {/* Delete action button */}
        <button
          onClick={onRemove}
          className="flex items-center justify-center gap-1.5 w-full py-2 px-3 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-950/30 rounded-xl transition-all"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove File
        </button>
      </div>

      {/* Details & Metadata columns */}
      <div className="flex-1 flex flex-col justify-between gap-5 min-w-0">
        
        {/* Status bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/40 pb-3">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${
              status === 'complete' ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50' :
              status === 'clean' ? 'bg-sky-500 shadow-sm shadow-sky-500/50' :
              status === 'error' ? 'bg-rose-500' :
              'bg-amber-500 animate-pulse'
            }`} />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {status === 'complete' ? strings.statusComplete :
               status === 'clean' ? strings.statusClean :
               status === 'parsing' ? strings.statusParsing :
               status === 'stripping' ? strings.statusStripping :
               status === 'error' ? strings.statusError :
               strings.statusPending}
            </span>
          </div>

          {/* Error Message if present */}
          {status === 'error' && error && (
            <p className="text-xs font-medium text-rose-500 italic max-w-[200px] truncate" title={error}>
              {error}
            </p>
          )}
        </div>

        {/* EXIF Data details list */}
        <div className="flex-1">
          {metadata && metadata.hasMetadata ? (
            <div className="flex flex-col gap-4">
              
              {/* Leaked Location GPS Warning Banner */}
              {metadata.gps && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-amber-800 dark:text-amber-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {strings.locationWarning}
                      </p>
                      <p className="text-sm font-medium mt-0.5">
                        Lat: {metadata.gps.latitude}, Long: {metadata.gps.longitude}
                      </p>
                    </div>
                  </div>
                  <a
                    href={getGoogleMapsLink(metadata.gps)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 text-xs font-bold shadow-sm transition-all whitespace-nowrap self-start sm:self-center"
                  >
                    {strings.viewOnMap}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <p className="text-xs font-bold text-indigo-600/90 dark:text-indigo-400/95 uppercase tracking-wider">
                {strings.metadataDetected}
              </p>

              {/* Grid comparing original vs cleaned metadata values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-slate-50/50 dark:bg-slate-950/20 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40">
                {/* 1. Device Info */}
                {metadata.device && (
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Laptop className="h-3 w-3" />
                      {strings.fieldDevice}
                    </span>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <span className="line-through text-slate-400 dark:text-slate-500 truncate">
                        {metadata.device.make || ''} {metadata.device.model || ''}
                      </span>
                      <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20">
                        🛡️ Hidden
                      </span>
                    </div>
                  </div>
                )}

                {/* 2. Date Original */}
                {metadata.dateTime && (
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {strings.fieldDate}
                    </span>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <span className="line-through text-slate-400 dark:text-slate-500 truncate">
                        {metadata.dateTime}
                      </span>
                      <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20">
                        🛡️ Hidden
                      </span>
                    </div>
                  </div>
                )}

                {/* 3. Camera Settings */}
                {metadata.camera && (
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Camera className="h-3 w-3" />
                      {strings.fieldCamera}
                    </span>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2 flex-wrap">
                      <span className="line-through text-slate-400 dark:text-slate-500 truncate">
                        {[
                          metadata.camera.aperture,
                          metadata.camera.iso ? `ISO ${metadata.camera.iso}` : null,
                          metadata.camera.shutterSpeed,
                          metadata.camera.focalLength
                        ].filter(Boolean).join(' • ')}
                      </span>
                      <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20">
                        🛡️ Hidden
                      </span>
                    </div>
                  </div>
                )}

                {/* 4. Software */}
                {metadata.software && (
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <HelpCircle className="h-3 w-3" />
                      {strings.fieldSoftware}
                    </span>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <span className="line-through text-slate-400 dark:text-slate-500 truncate">
                        {metadata.software}
                      </span>
                      <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20">
                        🛡️ Hidden
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Clear/Safe state */
            <div className="flex flex-col items-center justify-center p-6 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl border border-slate-100 dark:border-slate-800/40 text-center gap-2.5 h-full min-h-[100px]">
              <div className="h-9 w-9 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="max-w-xs">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {strings.noMetadataFound}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Download action button */}
        {cleanedBlob && (
          <div className="flex justify-end pt-2">
            <button
              onClick={onDownload}
              className="inline-flex items-center gap-2 py-2.5 px-5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all select-none hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              Download Clean Photo
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
