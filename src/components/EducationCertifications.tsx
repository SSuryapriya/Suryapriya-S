/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar, BookOpen, ChevronRight } from 'lucide-react';
import { timeline, certifications } from '../data';

export default function EducationCertifications() {
  return (
    <section id="education" className="py-20 sm:py-28 bg-slate-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Education Timeline Column */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
                EDUCATION & MILESTONES
              </h2>
              <h3 className="font-sans text-3xl font-black text-slate-900 tracking-tight">
                Academic Background
              </h3>
            </div>

            <div className="relative border-l border-slate-200 pl-6 sm:pl-8 space-y-12 ml-4">
              {timeline.map((event, idx) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline node */}
                  <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs transition-colors group-hover:border-indigo-600">
                    <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
                  </div>

                  {/* Year Tag */}
                  <span className="inline-block font-mono text-xs text-indigo-600 font-bold bg-indigo-50 rounded-md px-2.5 py-1 mb-3">
                    {event.year}
                  </span>

                  <h4 className="font-sans text-lg sm:text-xl font-bold text-slate-900">
                    {event.title}
                  </h4>
                  <p className="font-mono text-xs sm:text-sm text-slate-500 font-medium tracking-wide mt-1">
                    {event.subtitle}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed mt-3 max-w-xl">
                    {event.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Grid Column */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
                PROFESSIONAL LICENSES
              </h2>
              <h3 className="font-sans text-3xl font-black text-slate-900 tracking-tight">
                Certifications
              </h3>
            </div>

            <div className="space-y-6">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="bg-white border border-slate-200/80 hover:border-indigo-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex items-start space-x-4 group"
                >
                  <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mt-1 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <span className="inline-flex items-center text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400">
                        <Calendar className="w-3 h-3 mr-1" />
                        {cert.date}
                      </span>
                      <h4 className="font-sans text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {cert.name}
                      </h4>
                    </div>
                    <p className="font-sans text-xs text-slate-500 font-medium">
                      Issued by: {cert.issuer}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 leading-normal">
                      {cert.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
