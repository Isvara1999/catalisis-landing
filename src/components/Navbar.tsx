import { useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import { CaretDown, List, X, Sun, Moon } from '@phosphor-icons/react';
import { LINKS, NAV_LINKS, PILLAR_LINKS } from '../data/links';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="w-14 h-8 bg-[#DBDBDB] dark:bg-white/10 border border-black/12 rounded-full backdrop-blur-[8px] saturate-[140%] shadow-md relative flex items-center justify-center cursor-pointer transition-colors"
    >
      <m.span
        animate={{ left: isDark ? 'calc(100% - 28px)' : '4px' }}
        className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white dark:bg-brand-light shadow-sm flex items-center justify-center"
      >
        {isDark ? <Moon className="w-3.5 h-3.5 text-white" /> : <Sun className="w-3.5 h-3.5 text-[#FF9100]" />}
      </m.span>
    </button>
  );
}

const mobileLinkClass =
  'block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5';

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav aria-label="Principal" className="fixed inset-x-0 top-4 z-[9999] w-[min(1180px,94vw)] mx-auto px-[18px] py-3 bg-paper-soft border border-black/12 rounded-[28px] backdrop-blur-[14px] saturate-[160%] shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2">
            <img
              src="/logotipo.svg"
              alt="Catalisis"
              width={123}
              height={32}
              className={`h-8 object-contain transition-all ${isDark ? 'brightness-0 invert' : ''}`}
            />
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-4 text-sm">
            <div className="relative group">
              <button className="inline-flex items-center gap-2 font-semibold opacity-90 hover:opacity-100 cursor-pointer">
                Pilares <CaretDown className="w-4 h-4" />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all rounded-xl surface absolute top-full left-0 mt-2 w-56 p-2 shadow-xl z-50">
                {PILLAR_LINKS.map((l) => (
                  <a key={l.href} href={l.href} className="block px-3 py-2 rounded-lg hover:bg-black/5">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="font-semibold opacity-90 hover:opacity-100">
                {l.label}
              </a>
            ))}
            <a href={LINKS.whatsappHero} target="_blank" rel="noopener" className="btn-primary px-3 py-2 text-sm rounded-[18px]">
              Hablemos
            </a>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              className="p-2 rounded-xl hover:bg-black/5"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-[80px] left-1/2 -translate-x-1/2 z-40 w-[min(92vw,640px)] rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-paper/90 border border-black/12 shadow-2xl p-4"
          >
            <div className="flex flex-col gap-3 font-semibold">
              <div className="rounded-2xl border border-black/12 bg-white dark:bg-paper overflow-hidden">
                <div className="px-5 py-3 border-b border-black/12">Pilares</div>
                <div className="p-2 flex flex-col gap-1">
                  {PILLAR_LINKS.map((l) => (
                    <a key={l.href} href={l.href} onClick={closeMenu} className="py-2 px-3 rounded-xl hover:bg-black/5">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={closeMenu} className={mobileLinkClass}>
                  {l.label}
                </a>
              ))}
              <a href="#contacto" onClick={closeMenu} className={mobileLinkClass}>
                Hablemos
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
