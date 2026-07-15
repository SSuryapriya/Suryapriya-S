/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Github, ArrowRight, Play, Database, FileSpreadsheet, TrendingUp, Cpu } from 'lucide-react';
import { personalInfo } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const stats = [
    { label: 'ML Algorithms Trained', value: '5+', icon: Cpu, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { label: 'Data Manipulation', value: 'Pandas', icon: FileSpreadsheet, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { label: 'SQL & Query Design', value: 'MySQL', icon: Database, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { label: 'Business Dashboards', value: 'Tableau', icon: TrendingUp, color: 'text-amber-600 bg-amber-50 border-amber-100' }
  ];

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="relative min-h-screen pt-28 pb-16 flex items-center bg-radial from-indigo-50/40 via-slate-50 to-white overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col space-y-6 sm:space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-indigo-600 text-white rounded-full px-4 py-1.5 text-xs font-mono font-semibold tracking-wide shadow-md shadow-indigo-600/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span>Available for Roles & Projects</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h2 variants={itemVariants} className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase">
                PORTFOLIO & RESUME
              </motion.h2>
              <motion.h1 variants={itemVariants} className="font-sans text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Suryapriya S
              </motion.h1>
              <motion.h3 variants={itemVariants} className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold text-indigo-600 leading-tight">
                Data Analyst & Computer Science Graduate
              </motion.h3>
            </div>

            <motion.div variants={itemVariants} className="space-y-4 text-slate-600 font-sans text-sm sm:text-base leading-relaxed max-w-2xl">
              {personalInfo.summary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            {/* Quick Contact Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-y-3 gap-x-6 text-xs font-mono text-slate-500 py-2 border-y border-slate-200/60">
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-slate-400" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-indigo-600 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-slate-400" />
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-indigo-600 transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{personalInfo.location}</span>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleScrollToProjects}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-sm sm:text-base font-bold transition-all shadow-lg shadow-indigo-600/25 gap-2 cursor-pointer hover:shadow-xl hover:translate-y-[-1px]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-sans text-sm sm:text-base font-semibold text-slate-800 transition-all shadow-xs hover:border-slate-300 gap-2 cursor-pointer"
              >
                <span>Send Message</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Graphic Visualization on Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 h-full flex items-center justify-center"
          >
            <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-2xl overflow-hidden relative group max-w-md lg:max-w-none">
              {/* Header Bar */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-[11px] font-mono font-medium text-slate-400 tracking-wider uppercase">
                  terminal_analyst_session.py
                </div>
                <div className="w-3"></div>
              </div>

              {/* Console Workspace Mockup */}
              <div className="p-5 font-mono text-xs text-slate-400 bg-slate-950 space-y-4 min-h-[340px] select-none">
                <div>
                  <span className="text-slate-500"># Initializing Data Analyst Framework</span>
                  <br />
                  <span className="text-emerald-400">import</span> pandas <span className="text-emerald-400">as</span> pd
                  <br />
                  <span className="text-emerald-400">import</span> numpy <span className="text-emerald-400">as</span> np
                  <br />
                  <span className="text-emerald-400">from</span> sklearn.ensemble <span className="text-emerald-400">import</span> RandomForestRegressor
                </div>

                <div className="border-t border-slate-800/80 pt-3">
                  <span className="text-slate-500"># Load dataset & run EDA</span>
                  <br />
                  <span className="text-slate-300">df = pd.read_csv("book_sales_data.csv")</span>
                  <br />
                  <span className="text-slate-300">df.clean_nulls().normalize_features()</span>
                  <br />
                  <span className="text-amber-400">&gt;&gt;&gt; Shape: (14820, 12) | Null records: 0</span>
                </div>

                <div className="border-t border-slate-800/80 pt-3">
                  <span className="text-slate-500"># Model evaluation metrics</span>
                  <br />
                  <span className="text-slate-300">rf = RandomForestRegressor(n_estimators=100)</span>
                  <br />
                  <span className="text-slate-300">rf.fit(X_train, y_train)</span>
                  <br />
                  <span className="text-slate-300">score = rf.score(X_test, y_test)</span>
                  <br />
                  <span className="text-cyan-400">print(f"R² Prediction Accuracy: {'{'}score * 100:.2f{'}'}%")</span>
                  <br />
                  <span className="text-emerald-400 font-bold">&gt;&gt;&gt; R² Prediction Accuracy: 92.42%</span>
                </div>

                {/* Live Matrix Mockup */}
                <div className="border-t border-slate-800/80 pt-3 text-[10px]">
                  <span className="text-slate-500"># Correlation Matrix:</span>
                  <div className="grid grid-cols-4 gap-1 mt-1 font-mono text-center">
                    <div className="bg-slate-900 p-1 text-slate-500">Sales</div>
                    <div className="bg-slate-900 p-1 text-slate-500">Price</div>
                    <div className="bg-slate-900 p-1 text-slate-500">Views</div>
                    <div className="bg-slate-900 p-1 text-slate-500">Rating</div>
                    
                    <div className="bg-emerald-955 text-emerald-400 p-1 font-semibold border border-emerald-800/40 rounded-xs">1.00</div>
                    <div className="bg-red-955 text-red-400 p-1 rounded-xs">-0.42</div>
                    <div className="bg-emerald-900 text-emerald-300 p-1 rounded-xs">0.82</div>
                    <div className="bg-emerald-900 text-emerald-300 p-1 rounded-xs">0.68</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bento Strip */}
        <div className="mt-16 sm:mt-24">
          <h4 className="text-center text-xs font-mono font-bold tracking-[0.25em] text-slate-400 uppercase mb-8">
            Core Technical Highlights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white border border-slate-200/80 hover:border-slate-300/80 p-5 rounded-2xl flex items-center space-x-4 shadow-xs hover:shadow-md transition-all group"
                >
                  <div className={`p-3 rounded-xl border ${stat.color} transition-transform group-hover:scale-110`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
                      {stat.value}
                    </div>
                    <div className="text-xs font-medium text-slate-500 font-sans mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
