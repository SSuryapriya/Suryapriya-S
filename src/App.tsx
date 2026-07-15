/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Simulators from './components/Simulators';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col selection:bg-zinc-950 selection:text-white">
      {/* Navigation Header */}
      <Header />

      {/* Main Content Layout */}
      <main className="flex-grow">
        {/* About & Profile Summary */}
        <Hero />

        {/* Technical Competence */}
        <Skills />

        {/* Project Showcases */}
        <Projects />

        {/* Live Interactive Model Simulators */}
        <Simulators />

        {/* Education History & Certificates */}
        <EducationCertifications />

        {/* Messaging & Channels */}
        <Contact />
      </main>

      {/* Document Footer */}
      <Footer />
    </div>
  );
}

