/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Database, BarChart3, Binary, Settings, Terminal, CheckCircle2 } from 'lucide-react';
import { skills } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'All' | 'Languages' | 'Analysis' | 'Visualization' | 'ML & AI' | 'Tools' | 'Python Libraries'>('All');

  const categories = [
    { id: 'All', label: 'All Skills', icon: Terminal },
    { id: 'Languages', label: 'Languages', icon: Code2 },
    { id: 'Analysis', label: 'Data Analysis', icon: CheckCircle2 },
    { id: 'Visualization', label: 'Visualization', icon: BarChart3 },
    { id: 'ML & AI', label: 'Machine Learning', icon: Binary },
    { id: 'Tools', label: 'Tools', icon: Settings }
  ] as const;

  // Adjust categories based on filters
  const displayFilteredSkills = skills.filter(skill => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Languages') return skill.category === 'Languages' || skill.category === 'Databases';
    if (activeTab === 'Tools') return skill.category === 'Tools' || skill.category === 'Python Libraries';
    return skill.category === activeTab;
  });

  return (
    <section id="skills" className="py-20 sm:py-28 bg-white border-y border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
            TECHNICAL REPERTOIRE
          </h2>
          <h3 className="font-sans text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Skills & Data Science Competences
          </h3>
          <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
            A comprehensive overview of programming languages, databases, analysis methodologies, and visualization platforms utilized to parse data and build predictors.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center space-x-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                    : 'bg-slate-50 border border-slate-200 text-slate-650 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <IconComp className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayFilteredSkills.map((skill, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="bg-white border border-slate-200/80 hover:border-indigo-200 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all group"
              >
                <div>
                  <h4 className="font-sans text-base sm:text-lg font-bold text-slate-900 mb-1.5 group-hover:text-indigo-600 transition-colors">
                    {skill.name}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 leading-normal">
                    {skill.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
