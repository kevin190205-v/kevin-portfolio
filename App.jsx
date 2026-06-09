import './index.css';

import Navbar     from './components/Navbar';
import StarCanvas from './components/StarCanvas';
import Background from './components/Background';
import Footer     from './components/Footer';

import Hero       from './sections/Hero';
import About      from './sections/About';
import Skills     from './sections/Skills';
import Projects   from './sections/Projects';
import Education  from './sections/Education';
import Contact    from './sections/Contact';

export default function App() {
  return (
    <div style={{ fontFamily:"'Inter','Segoe UI',sans-serif", background:"#060818", color:"#e2e8f0", minHeight:"100vh", overflowX:"hidden" }}>
      {/* Global background layers */}
      <StarCanvas />
      <Background />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
