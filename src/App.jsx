import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ICT from './pages/ICT';
import Biomedicals from './pages/Biomedicals';
import AntigravityParticles from './components/ui/AntigravityParticles';

function App() {
  return (
    <>
      <AntigravityParticles />
      <Navbar />
      
      <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ict" element={<ICT />} />
          <Route path="/biomedicals" element={<Biomedicals />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
