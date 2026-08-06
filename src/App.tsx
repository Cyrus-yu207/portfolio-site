import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import About from './sections/About';
import VideoWorks from './sections/VideoWorks';
import ImageWorks from './sections/ImageWorks';

function App() {
  const [activeSection, setActiveSection] = useState('about');

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const sections = ['about', 'video', 'image'];
      const currentIndex = sections.indexOf(activeSection);
      
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const nextIndex = (currentIndex + 1) % sections.length;
        setActiveSection(sections[nextIndex]);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prevIndex = (currentIndex - 1 + sections.length) % sections.length;
        setActiveSection(sections[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection]);

  return (
    <div className="relative w-full min-h-screen bg-dark">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />
      
      <main className="w-full">
        {activeSection === 'about' && <About />}
        {activeSection === 'video' && <VideoWorks />}
        {activeSection === 'image' && <ImageWorks />}
      </main>
    </div>
  );
}

export default App;
