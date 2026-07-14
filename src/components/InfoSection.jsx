import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ShieldAlert, Eye } from 'lucide-react';
import { strings } from '../utils/strings';

export default function InfoSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full flex flex-col gap-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
      
      {/* Introduction Card */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        {/* Background glow decorator */}
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-indigo-500/5 blur-3xl" />
        
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
            <ShieldAlert className="h-5.5 w-5.5" />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {strings.whyTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {strings.whyIntro}
            </p>
          </div>
        </div>
      </div>

      {/* Accordion FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {strings.faqList.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className="glass-panel-interactive rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => toggleFaq(index)}
            >
              <div className="flex items-center justify-between p-5 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    <HelpCircle className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {faq.q}
                  </h3>
                </div>
                <ChevronDown className={`h-4.5 w-4.5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </div>
              
              <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-48 opacity-100 border-t border-slate-100 dark:border-slate-800/40' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <p className="p-5 text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/20 dark:bg-slate-950/10">
                  {faq.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
    </section>
  );
}
