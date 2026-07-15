/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, User, HelpCircle, FileText } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-slate-400 font-bold text-xs sm:text-sm tracking-[0.25em] uppercase mb-3">
            GET IN TOUCH
          </h2>
          <h3 className="font-sans text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Connect & Collaborate
          </h3>
          <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
            Interested in hiring me as a Data Analyst or consulting on predictive modeling dashboards? Drop a message below or contact me directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h4 className="font-sans text-xl font-bold text-slate-900">
                Direct Channels
              </h4>
              <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
                Feel free to email me, call me, or mail official documents to my primary address in Tamilnadu. I aim to reply within 24 business hours.
              </p>
            </div>

            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center space-x-4 p-4 border border-slate-200/80 rounded-xl hover:border-indigo-200 hover:bg-slate-50/50 transition-all group"
              >
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-105 transition-transform shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Official Email
                  </div>
                  <div className="font-mono text-sm sm:text-base text-slate-900 font-semibold break-all">
                    {personalInfo.email}
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center space-x-4 p-4 border border-slate-200/80 rounded-xl hover:border-indigo-200 hover:bg-slate-50/50 transition-all group"
              >
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Telephone
                  </div>
                  <div className="font-mono text-sm sm:text-base text-slate-900 font-semibold">
                    {personalInfo.phone}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 border border-slate-200/80 rounded-xl hover:border-indigo-200 hover:bg-slate-50/50 transition-all group">
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-105 transition-transform shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Location
                  </div>
                  <div className="font-sans text-sm sm:text-base text-slate-900 font-semibold">
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>Email Address *</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>Subject</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 cursor-pointer"
                    >
                      <option value="">General Inquiry</option>
                      <option value="Hiring">Job / Recruitment Offer</option>
                      <option value="Consulting">Consultancy Project</option>
                      <option value="Feedback">Feedback on Portfolio</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="font-sans text-xs font-bold text-slate-700 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      <span>Message *</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Suryapriya, let's discuss..."
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-sm font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="flex justify-center">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-sans text-xl font-bold text-slate-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="font-sans text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out. Suryapriya will get back to you at your email address as soon as possible.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-sans text-xs font-bold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
