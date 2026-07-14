/**
 * Checks if a file is a HEIC/HEIF image.
 * @param {File} file The file to check
 * @returns {boolean} True if the file is HEIC
 */
export function isHeic(file) {
  const extension = file.name.split('.').pop()?.toLowerCase();
  return (
    file.type === 'image/heic' ||
    file.type === 'image/heif' ||
    extension === 'heic' ||
    extension === 'heif'
  );
}

/**
 * Dynamically imports heic2any and converts a HEIC file to JPEG.
 * @param {File} file The HEIC file
 * @returns {Promise<File>} Converted JPEG File
 */
export async function convertHeicToJpeg(file) {
  try {
    // Dynamic import to keep main bundle size small and load HEIC converter on demand
    const heic2anyModule = await import('heic2any');
    const heic2any = heic2anyModule.default || heic2anyModule;

    const converted = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.92
    });

    const resultBlob = Array.isArray(converted) ? converted[0] : converted;
    const cleanName = file.name.replace(/\.heic$/i, '.jpg').replace(/\.heif$/i, '.jpg');
    
    return new File([resultBlob], cleanName, { type: 'image/jpeg' });
  } catch (error) {
    console.error("HEIC conversion failed:", error);
    throw new Error("Could not convert HEIC image. Your browser or device might be low on memory.");
  }
}

/**
 * Strips EXIF metadata from an image using canvas re-rasterization.
 * @param {File|Blob} fileBlob The image to strip
 * @param {string} originalType The MIME type of the original file
 * @returns {Promise<Blob>} The clean image blob
 */
export function stripMetadata(fileBlob, originalType) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      const img = new Image();
      
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          if (!ctx) {
            reject(new Error("Could not create 2D canvas context"));
            return;
          }

          // In modern browsers (since ~2020), image-orientation is active by default.
          // The browser automatically rotates the image when drawn to canvas.
          // Therefore, naturalWidth and naturalHeight reflect the correctly oriented dimensions.
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          
          // Clear and draw image
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);

          // Standardize target export MIME type
          let mimeType = originalType;
          if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
            mimeType = 'image/jpeg';
          }

          // Use canvas.toBlob to generate the clean image (no headers/EXIF)
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error("Failed to export image from Canvas"));
              }
            },
            mimeType,
            mimeType === 'image/png' ? undefined : 0.92 // high quality jpeg/webp re-export
          );
        } catch (err) {
          reject(err);
        }
      };
      
      img.onerror = () => {
        reject(new Error("Failed to load image file into browser memory"));
      };
      
      img.src = event.target.result;
    };
    
    reader.onerror = () => {
      reject(new Error("Failed to read image file data"));
    };
    
    reader.readAsDataURL(fileBlob);
  });
}
