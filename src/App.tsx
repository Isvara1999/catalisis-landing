import { LazyMotion, MotionConfig } from 'motion/react';
import { IconContext } from '@phosphor-icons/react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Results from './components/Results';
import Differentials from './components/Differentials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    // LazyMotion descarga las funciones de animación después del primer render (el bundle inicial
    // pesa menos). reducedMotion="user" respeta la preferencia "reducir movimiento" del sistema.
    <LazyMotion features={() => import('./motionFeatures').then((mod) => mod.default)} strict>
    <MotionConfig reducedMotion="user">
      <IconContext.Provider value={{ weight: 'thin' }}>
        <div className="min-h-screen transition-colors duration-300">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-brand focus:text-white focus:font-bold"
          >
            Saltar al contenido
          </a>
          <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
          <Hero />
          <main id="main-content" className="container mx-auto px-6 md:px-8">
            <About />
            <Services />
            <Process />
            <Results />
            <Differentials />
            <Team />
            <Contact />
          </main>
          <Footer />
        </div>
      </IconContext.Provider>
    </MotionConfig>
    </LazyMotion>
  );
}
