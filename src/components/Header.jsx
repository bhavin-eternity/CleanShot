import React, { useEffect, useState } from 'react';
import { Sun, Moon, ShieldAlert } from 'lucide-react';
import { strings } from '../utils/strings';

export default function Header() {
  const [theme, setTheme] = useState('light');
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    // Check if running inside Telegram WebApp
    const tg = window.Telegram?.WebApp;
    if (tg && tg.initData) {
      setIsTelegram(true);
      
      // Function to apply Telegram theme parameters
      const applyTelegramTheme = () => {
        const colorScheme = tg.colorScheme; // 'dark' or 'light'
        setTheme(colorScheme);
        if (colorScheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      };

      // Initial apply
      applyTelegramTheme();

      // Listen to Telegram theme changes
      tg.onEvent('themeChanged', applyTelegramTheme);
      return () => {
        tg.offEvent('themeChanged', applyTelegramTheme);
      };
    } else {
      // Standalone browser theme detection
      const savedTheme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      
      setTheme(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, []);

  const toggleTheme = () => {
    if (isTelegram) return; // Telegram WebApp handles theme automatically
    
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="relative flex flex-col items-center justify-between gap-4 py-8 text-center sm:flex-row sm:text-left border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent sm:text-4xl">
            {strings.appName}
          </h1>
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 max-w-md">
          {strings.tagline}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {isTelegram ? (
          <span className="inline-flex items-center rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-600 dark:text-sky-400 ring-1 ring-inset ring-sky-500/20">
            Telegram Mini App Mode
          </span>
        ) : (
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-indigo-600" />}
          </button>
        )}
      </div>
    </header>
  );
}
