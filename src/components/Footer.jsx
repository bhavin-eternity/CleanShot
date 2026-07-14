import React from 'react';
import { strings, socialLinks } from '../utils/strings';

// Custom SVG icon for Telegram plane logo
const TelegramIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.98 1.25-5.59 3.69-.53.36-1 .54-1.42.53-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.38-.49 1.04-.75 4.08-1.77 6.81-2.95 8.19-3.52 3.9-1.63 4.71-1.91 5.24-1.92.12 0 .38.03.55.17.14.12.18.29.2.42-.01.08-.01.17-.02.26z"/>
  </svg>
);

// Custom SVG icon for Twitter/X
const XIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

// Custom SVG icon for Instagram
const InstagramIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);



// Custom SVG icon for GitHub
const GithubIcon = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="w-full flex flex-col items-center gap-6 py-10 border-t border-slate-200/50 dark:border-slate-800/50 text-center">
      
      {/* Bio section */}
      <div className="max-w-md">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {strings.footerBio}
        </p>
      </div>

      {/* Social links grid */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          {strings.footerConnect}
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 justify-center">
          {/* Telegram Channel */}
          <a
            href={socialLinks.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl hover:bg-sky-500/10 hover:border-sky-500/30 dark:hover:border-sky-500/20 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-all font-semibold text-xs justify-center"
          >
            <TelegramIcon className="h-4.5 w-4.5" />
            <span className="truncate">{strings.socialTelegram}</span>
          </a>

          {/* Twitter / X */}
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl hover:bg-slate-900/10 dark:hover:bg-white/10 hover:border-slate-800 dark:hover:border-slate-200 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all font-semibold text-xs justify-center"
          >
            <XIcon className="h-4 w-4" />
            <span>{strings.socialX.split(' / ')[1]}</span>
          </a>

          

     

          {/* GitHub */}
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl hover:bg-slate-800/10 dark:hover:bg-slate-100/10 hover:border-slate-700 dark:hover:border-slate-300 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all font-semibold text-xs justify-center col-span-2 sm:col-span-1"
          >
            <GithubIcon className="h-4 w-4" />
            <span>{strings.socialGitHub}</span>
          </a>
        </div>
      </div>
      
      {/* Sub-footer copyright */}
      <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-4">
        © {new Date().getFullYear()} {strings.appName}. All rights reserved.
      </div>
    </footer>
  );
}
