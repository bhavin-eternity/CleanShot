# CleanShot 🛡️ — Privacy-First EXIF & GPS Photo Stripper

**CleanShot** is a single-page, frontend-only web application designed to strip hidden EXIF metadata (such as GPS coordinates, camera parameters, timestamps, and device info) from your photos before sharing them online. 

It is designed to be highly secure, mobile-friendly, and optimized to run as a **Telegram Mini App** or a standalone website.

---

## 🔒 Privacy Guarantee
*   **Zero Server Uploads:** Your images are processed entirely in your browser using standard HTML5 Canvas re-rasterization and in-memory Blobs. 
*   **No Tracking/Analytics:** No image content or private data ever leaves your device. No backend server exists, and no network calls are ever made containing your images.
*   **In-Memory Only:** CleanShot does not persist uploaded files to `localStorage` or `sessionStorage`. All file buffers are discarded immediately on page refresh.

---

## 🛠️ Tech Stack & Key Libraries

*   **React + Vite:** Extremely fast, modern dev environment and build compiler.
*   **Tailwind CSS v3:** A modern utility-first stylesheet for custom dark mode and glassmorphic designs.
*   **`exifr` (Metadata Viewer):** Used for parsing EXIF headers on the client side. We chose `exifr` because it is lightweight, extremely fast, actively maintained, and handles modern binary segments (HEIC, WebP, JPEG) without requiring any external APIs.
*   **`heic2any` (HEIC Converter):** Since non-Apple/older platforms cannot render HEIC images natively in HTML `<canvas>` or `<img>` elements, we use `heic2any` to convert Apple's HEIC photos to standard JPEG in the browser. It is loaded via **dynamic imports**, meaning the large library is only downloaded if the user actually uploads a HEIC photo.
*   **`jszip` (Batch Downloader):** Enables batch processing. If multiple files are uploaded, users can bundle and download all stripped images as a single `.zip` file generated entirely in the client-side memory.
*   **Telegram WebApp SDK:** Configured to automatically initialize when loaded inside Telegram, expanding the view and matching Telegram's dark/light theme parameters.

---

## 🚀 Deployment Instructions

CleanShot compiles down to a 100% static folder (`dist/`) which can be deployed to any static host with zero server configuration.

### Prerequisites
Make sure you have Node.js (v18+) installed:
```bash
npm install
```

### Build for Production
Run the build script to generate the static files:
```bash
npm run build
```
This output is saved to the `/dist` directory.

### Deploying to Vercel (Zero Configuration)
1. Install the Vercel CLI: `npm install -g vercel`
2. Run `vercel` in the project root.
3. Choose the default settings (Vercel will auto-detect Vite and set the output directory to `dist`).

Alternatively, import your repository on [Vercel Dashboard](https://vercel.com/) and click deploy.

### Deploying to Netlify (Zero Configuration)
1. Install the Netlify CLI: `npm install -g netlify-cli`
2. Run `netlify deploy --prod` and select the `dist` folder as your publish directory.

Alternatively, connect your repository on the [Netlify Dashboard](https://app.netlify.com/), and configure:
*   **Build command:** `npm run build`
*   **Publish directory:** `dist`

---

## 📂 Project Structure
```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── utils/
    │   ├── strings.js          # User-facing text copy (Malayalam/Manglish localization ready)
    │   ├── metadataParser.js   # Wrapper around exifr for reading image attributes
    │   └── imageStripper.js    # Canvas-based stripping & HEIC converter
    └── components/
        ├── Header.jsx          # App Header, Dark Mode toggle & Telegram WebApp theme hooks
        ├── Dropzone.jsx        # Drag-and-drop file inputs & Privacy guarantee notice
        ├── ImageCard.jsx       # Side-by-side metadata comparisons (original vs secure), Map pin redirections
        ├── ImageList.jsx       # Batch list controls & JSZip compiler trigger
        ├── InfoSection.jsx     # Educational FAQ section explaining photo data leak risks
        └── Footer.jsx          # Maker bio and custom SVG social icons
```
