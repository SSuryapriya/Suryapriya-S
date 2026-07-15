/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronUp, Award } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="flex items-center space-x-3 text-white">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-mono font-bold">
              S
            </div>
            <div>
              <h4 className="font-sans text-sm font-bold tracking-tight">
                {personalInfo.name}
              </h4>
              <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                {personalInfo.title}
              </p>
            </div>
          </div>

          {/* Subtext */}
          <div className="text-center md:text-right font-sans text-xs text-slate-500 max-w-sm">
            Providing high-caliber machine learning classification, data preprocessing, and business intelligence dashboards.
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <div className="font-sans text-xs text-slate-600">
            © {new Date().getFullYear()} Suryapriya S. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-950 hover:text-indigo-400 border border-slate-800 hover:border-indigo-900 text-slate-300 transition-colors text-xs font-mono font-bold cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
