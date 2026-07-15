/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ExternalLink, Database, BarChart3, TrendingUp, Cpu, Server, ClipboardList, CheckCircle } from 'lucide-react';
import { projects } from '../data';

export default function Projects() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'book-sales':
        return <TrendingUp className="w-5 h-5 text-indigo-600" />;
      case 'college-portal':
        return <Server className="w-5 h-5 text-teal-600" />;
      case 'dengue-prediction':
        return <Cpu className="w-5 h-5 text-sky-600" />;
      default:
        return <BarChart3 className="w-5 h-5 text-slate-600" />;
    }
  };

  const getBorderColor = (id: string) => {
    switch (id) {
      case 'book-sales':
        return 'hover:border-indigo-300';
      case 'college-portal':
        return 'hover:border-teal-300';
      case 'dengue-prediction':
        return 'hover:border-sky-300';
      default:
        return 'hover:border-slate-300';
    }
  };

  const getBadgeStyle = (id: string) => {
    switch (id) {
      case 'book-sales':
        return 'text-indigo-600 bg-indigo-50';
      case 'college-portal':
        return 'text-teal-600 bg-teal-50';
      case 'dengue-prediction':
        return 'text-sky-600 bg-sky-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 bg-slate-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
            ACCOMPLISHED PROJECTS
          </h2>
          <h3 className="font-sans text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Hands-on Portfolio Works
          </h3>
          <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
            Realized system implementations, modeling pipelines, and visual dashboards solving concrete operational, educational, and public-health challenges.
          </p>
        </div>

        {/* Projects Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px] ${getBorderColor(project.id)}`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-2.5 rounded-xl border border-slate-100 ${getBadgeStyle(project.id)}`}>
                    {getIcon(project.id)}
                  </div>
                  <span className={`font-mono text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md ${getBadgeStyle(project.id)}`}>
                    {project.category}
                  </span>
                </div>

                {/* Titles */}
                <div className="space-y-1 mb-4">
                  <h4 className="font-sans text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {project.title}
                  </h4>
                  <p className="font-mono text-xs text-slate-500 font-medium tracking-wide">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-slate-600 leading-relaxed mb-6 border-b border-slate-100 pb-5">
                  {project.description}
                </p>

                {/* Bullet Points from Resume */}
                <div className="space-y-3 mb-6">
                  <h5 className="font-mono text-[11px] font-bold tracking-widest text-slate-400 uppercase">
                    Core Implementations
                  </h5>
                  <ul className="space-y-2.5">
                    {project.bullets.slice(0, 3).map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-indigo-600 mt-0.5 mr-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                    {project.bullets.length > 3 && (
                      <li className="text-xs text-slate-400 font-sans italic pl-6">
                        + {project.bullets.length - 3} more technical achievements listed below...
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              <div>
                {/* Metrics Grid */}
                {project.metrics && (
                  <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200/60 p-3 rounded-xl mb-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center">
                        <div className="text-xs sm:text-sm font-black text-slate-900 tracking-tight font-sans">
                          {metric.value}
                        </div>
                        <div className="text-[9px] font-mono font-medium text-slate-500 tracking-tight leading-none mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors font-medium px-2 py-0.5 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
