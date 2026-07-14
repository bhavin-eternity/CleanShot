import exifr from 'exifr';

/**
 * Parses EXIF metadata from an image file/blob.
 * @param {File|Blob} file The image file to parse
 * @returns {Promise<Object>} An object containing structured EXIF metadata
 */
export async function parseMetadata(file) {
  try {
    // Parse all metadata blocks using exifr
    const raw = await exifr.parse(file, {
      gps: true,
      tiff: true,
      exif: true,
      xmp: true,
      iptc: true,
      icc: false
    });

    if (!raw) {
      return { hasMetadata: false };
    }

    // Extract GPS coordinates
    let gps = null;
    if (typeof raw.latitude === 'number' && typeof raw.longitude === 'number') {
      gps = {
        latitude: Number(raw.latitude.toFixed(6)),
        longitude: Number(raw.longitude.toFixed(6))
      };
    }

    // Extract device manufacturer and model
    let device = null;
    if (raw.Make || raw.Model) {
      device = {
        make: raw.Make ? String(raw.Make).trim() : null,
        model: raw.Model ? String(raw.Model).trim() : null
      };
    }

    // Extract date and time
    let dateTime = null;
    const rawDate = raw.DateTimeOriginal || raw.CreateDate || raw.ModifyDate || raw.DateTime;
    if (rawDate) {
      dateTime = rawDate instanceof Date ? rawDate.toLocaleString() : String(rawDate);
    }

    // Extract camera settings
    let camera = null;
    if (raw.FNumber || raw.ISO || raw.ExposureTime || raw.FocalLength) {
      let shutterSpeed = null;
      if (raw.ExposureTime) {
        const expTime = Number(raw.ExposureTime);
        shutterSpeed = expTime < 1 
          ? `1/${Math.round(1 / expTime)}`
          : `${expTime}s`;
      }

      camera = {
        aperture: raw.FNumber ? `f/${raw.FNumber}` : null,
        iso: raw.ISO ? String(raw.ISO) : null,
        shutterSpeed,
        focalLength: raw.FocalLength ? `${raw.FocalLength}mm` : null
      };
    }

    // Extract software
    const software = raw.Software ? String(raw.Software).trim() : null;

    // Check if we actually found anything of interest
    const hasMetadata = !!(gps || device || dateTime || camera || software);

    return {
      hasMetadata,
      gps,
      device,
      dateTime,
      camera,
      software
    };
  } catch (error) {
    console.error("Error parsing EXIF metadata:", error);
    // If exifr throws because it has absolutely no EXIF records or unsupported format,
    // we return hasMetadata: false, rather than breaking the application flow.
    return { hasMetadata: false, error: error.message };
  }
}
