import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import Header from './components/Header';
import Dropzone from './components/Dropzone';
import ImageList from './components/ImageList';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import { parseMetadata } from './utils/metadataParser';
import { isHeic, convertHeicToJpeg, stripMetadata } from './utils/imageStripper';
import ShareModal from './components/ShareModal';


export default function App() {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [shareFile, setShareFile] = useState(null);


  // Initialize Telegram WebApp SDK properties on mount
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      try {
        tg.ready();
        tg.expand();
      } catch (err) {
        console.error("Failed to initialize Telegram WebApp SDK:", err);
      }
    }
  }, []);

  // Background queue worker to process files sequentially (safest for memory/CPU)
  useEffect(() => {
    const pendingItem = files.find(f => f.status === 'pending');
    
    if (pendingItem) {
      setIsProcessing(true);
      processFile(pendingItem.id);
    } else {
      // Check if any items are actively processing
      const active = files.some(f => ['parsing', 'stripping'].includes(f.status));
      setIsProcessing(active);
    }
  }, [files]);

  // Main file processing execution
  const processFile = async (id) => {
    // 1. Transition state to 'parsing'
    setFiles(prev => prev.map(item => 
      item.id === id ? { ...item, status: 'parsing' } : item
    ));

    // Get current item snapshot
    const currentItem = files.find(f => f.id === id);
    if (!currentItem) return;

    try {
      let targetFile = currentItem.file;
      let parsedMeta = null;

      // 2. Handle HEIC/HEIF files
      if (isHeic(targetFile)) {
        // Parse original HEIC EXIF before conversion drops it
        try {
          parsedMeta = await parseMetadata(targetFile);
        } catch (e) {
          console.warn("Could not parse metadata from original HEIC:", e);
        }

        // Convert the HEIC blob to standard JPEG
        targetFile = await convertHeicToJpeg(targetFile);
        
        // Update file object and format in the queue
        setFiles(prev => prev.map(item => 
          item.id === id ? { ...item, file: targetFile } : item
        ));
      } else {
        // Standard parse for JPEG/PNG/WebP
        parsedMeta = await parseMetadata(targetFile);
      }

      // 3. Update parsed metadata & transition state to 'stripping'
      setFiles(prev => prev.map(item => 
        item.id === id ? { ...item, metadata: parsedMeta, status: 'stripping' } : item
      ));

      // 4. Strip the metadata by re-drawing onto Canvas and exporting
      const cleanBlob = await stripMetadata(targetFile, targetFile.type);

      // 5. Finalize item state
      setFiles(prev => prev.map(item => 
        item.id === id ? { 
          ...item, 
          cleanedBlob: cleanBlob,
          status: parsedMeta?.hasMetadata ? 'complete' : 'clean'
        } : item
      ));

    } catch (error) {
      console.error("Error processing file:", error);
      setFiles(prev => prev.map(item => 
        item.id === id ? { 
          ...item, 
          status: 'error', 
          error: error.message || "An unknown processing error occurred" 
        } : item
      ));
    }
  };

  const handleFilesSelected = (newFiles) => {
    // Map raw file objects into item queue
    const items = newFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      status: 'pending',
      metadata: null,
      cleanedBlob: null,
      error: null
    }));
    setFiles(prev => [...prev, ...items]);
  };

  const handleRemoveItem = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setFiles([]);
    setIsProcessing(false);
  };

  const handleDownloadItem = (index) => {
    const item = files[index];
    if (!item || !item.cleanedBlob) return;
    
    const cleanName = getCleanFilename(item.file.name);
    
    // Detect Telegram Mini App environment
    const tg = window.Telegram?.WebApp;
    const isTelegram = !!(tg && (tg.initData || tg.platform !== 'unknown'));
    
    if (isTelegram) {
      setShareFile({
        blob: item.cleanedBlob,
        filename: cleanName,
        isZip: false
      });
    } else {
      downloadBlob(item.cleanedBlob, cleanName);
    }
  };

  const handleDownloadAllZip = async () => {
    const completedItems = files.filter(item => item.status === 'complete' || item.status === 'clean');
    if (completedItems.length === 0) return;

    setIsProcessing(true);
    try {
      const zip = new JSZip();
      const nameCounts = {};
      
      completedItems.forEach(item => {
        let cleanName = getCleanFilename(item.file.name);
        
        // Prevent name conflicts in ZIP folder
        if (nameCounts[cleanName]) {
          const parts = cleanName.split('.');
          const ext = parts.pop();
          const base = parts.join('.');
          cleanName = `${base}_(${nameCounts[cleanName]}).${ext}`;
          nameCounts[cleanName] = (nameCounts[cleanName] || 0) + 1;
        } else {
          nameCounts[cleanName] = 1;
        }

        zip.file(cleanName, item.cleanedBlob);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      
      // Detect Telegram Mini App environment
      const tg = window.Telegram?.WebApp;
      const isTelegram = !!(tg && (tg.initData || tg.platform !== 'unknown'));

      if (isTelegram) {
        setShareFile({
          blob: zipBlob,
          filename: 'cleanshot_photos.zip',
          isZip: true
        });
      } else {
        downloadBlob(zipBlob, 'cleanshot_photos.zip');
      }
    } catch (e) {
      console.error("ZIP bundling failed:", e);
      alert("Failed to bundle photos into ZIP. Please download files individually.");
    } finally {
      setIsProcessing(false);
    }
  };

  const getCleanFilename = (originalName) => {
    const parts = originalName.split('.');
    const ext = parts.pop();
    const base = parts.join('.');
    
    // HEIC is converted to JPEG, so enforce .jpg extension
    const targetExt = ['heic', 'heif'].includes(ext?.toLowerCase()) ? 'jpg' : ext;
    return `${base}_clean.${targetExt}`;
  };

  const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 min-h-screen justify-between">
        
        {/* Main Content Area */}
        <div className="flex flex-col gap-8 flex-1">
          <Header />
          <Dropzone onFilesSelected={handleFilesSelected} isProcessing={isProcessing} />
          
          <ImageList 
            items={files} 
            onRemoveItem={handleRemoveItem} 
            onDownloadItem={handleDownloadItem} 
            onClearAll={handleClearAll}
            onDownloadAllZip={handleDownloadAllZip}
            isProcessing={isProcessing}
          />
          
          <InfoSection />
        </div>

        {/* Footer Area */}
        <Footer />
      </div>

      {/* Telegram Share / Save Workaround Modal */}
      {shareFile && (
        <ShareModal
          blob={shareFile.blob}
          filename={shareFile.filename}
          isZip={shareFile.isZip}
          onClose={() => setShareFile(null)}
        />
      )}
    </div>
  );
}
