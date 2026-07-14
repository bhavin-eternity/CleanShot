export const strings = {
  appName: "CleanShot",
  tagline: "Strip hidden EXIF metadata and GPS location from your photos before sharing.",
  privacyPromise: "100% Private. Your photos never leave your device. All processing happens locally in-memory.",
  
  // Upload Zone
  dropzoneActive: "Drop your photos here...",
  dropzoneIdle: "Drag & drop photos here, or click to browse",
  supportNote: "Supports JPEG, PNG, WebP, and HEIC (Apple format)",
  processing: "Processing...",
  
  // Batch Actions
  clearAll: "Clear All",
  downloadAll: "Download Cleaned",
  downloadAllZip: "Zip & Download All ({count})",
  
  // File status
  statusPending: "Pending",
  statusParsing: "Parsing metadata...",
  statusStripping: "Stripping metadata...",
  statusComplete: "Cleaned & Ready",
  statusClean: "Already Clean",
  statusError: "Failed to process",
  
  // Metadata Section
  originalImage: "Original Photo",
  cleanedImage: "Cleaned Photo",
  noMetadataFound: "This photo is already clean! No hidden metadata was found.",
  metadataDetected: "Hidden metadata detected! Below is what will be removed:",
  metadataSummaryTitle: "Metadata Summary",
  
  // Metadata Fields
  fieldLocation: "GPS Coordinates",
  fieldDevice: "Device Model",
  fieldDate: "Date & Time Taken",
  fieldCamera: "Camera Settings",
  fieldSoftware: "Software / Editor",
  
  // Warnings and UI
  locationWarning: "⚠️ This photo reveals your exact location!",
  viewOnMap: "View on Google Maps",
  latitude: "Latitude",
  longitude: "Longitude",
  cameraAperture: "Aperture",
  cameraISO: "ISO",
  cameraShutter: "Shutter Speed",
  cameraFocal: "Focal Length",
  unknownValue: "Not specified",
  
  // Telegram download workarounds
  tmaDownloadTitle: "Save Clean Photo",
  tmaZipDownloadTitle: "Save Photos ZIP",
  tmaDownloadInstructions: "Telegram blocks direct downloads. Tap 'Share / Save' below, or long-press the image to save it to your photo gallery.",
  tmaZipDownloadInstructions: "Telegram blocks direct downloads. Tap 'Share / Save' below to save the ZIP file to your device or send it directly to a chat.",
  shareAction: "Share / Save",
  closeAction: "Close",
  shareUnsupported: "Your device or Telegram client does not support direct sharing in the WebApp. Please open CleanShot in a regular browser (Chrome or Safari) to download files.",
  
  // Explainer Section
  whyTitle: "Why does this matter?",
  whyIntro: "Every time you take a photo, your phone embeds invisible data (called EXIF) directly into the file. When you share these photos online, anyone can download them and read this data.",
  
  faqList: [
    {
      q: "What is EXIF metadata?",
      a: "EXIF (Exchangeable Image File Format) is metadata saved inside image files. It includes the exact GPS coordinates where the photo was taken, the device model, date and time, and camera settings."
    },
    {
      q: "How does CleanShot protect me?",
      a: "CleanShot takes your photo and re-rasterizes it onto an HTML5 canvas element inside your browser, then generates a new image. This process naturally drops all metadata headers, leaving you with a clean photo that contains only pixels."
    },
    {
      q: "Are my photos uploaded to a server?",
      a: "Absolutely not. CleanShot is a frontend-only tool. The conversion and stripping happen completely inside your web browser. No network calls are made to send your files anywhere."
    },
    {
      q: "Does stripping reduce my image quality?",
      a: "We export the clean image at a high quality setting (~92%). This preserves the visual clarity of your photo so it looks exactly the same, but without the hidden tracking data."
    }
  ],
  
  // Footer / About
  footerConnect: "Connect with me:",
  socialTelegram: "Botmorph",
  socialX: "Twitter / X",
  socialInstagram: "Instagram",
  socialYouTube: "YouTube",
  socialGitHub: "GitHub"
};

export const socialLinks = {
  telegram: "https://t.me/botmorph", // Placeholder link
  twitter: "https://x.com/bhavin_eternity",
  instagram: "https://instagram.com/placeholder",
  youtube: "https://youtube.com/placeholder",
  github: "https://github.com/bhavin-eternity/CleanShot"
};
