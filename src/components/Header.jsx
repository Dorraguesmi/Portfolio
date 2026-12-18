import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';
import { useScrollContext } from './ScrollContext.jsx';
import { navItems } from '../data/content.js';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { activeId } = useScrollContext();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Primary">
        <Link to="/#top" className="nav-mark" onClick={closeMenu}>
          Dorra Guesmi
        </Link>

        <ul className={`nav-links${isOpen ? ' is-open' : ''}`} id="navLinks">
          {navItems.map((item) =>
            isHome ? (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? 'is-active' : ''}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ) : (
              <li key={item.id}>
                {item.id === 'projects' ? (
                  <Link to="/projects" className="is-active" onClick={closeMenu}>
                    {item.label}
                  </Link>
                ) : (
                  <Link to={`/#${item.id}`} onClick={closeMenu}>
                    {item.label}
                  </Link>
                )}
              </li>
            )
          )}
          <li>
            {isHome ? (
              <a href="#contact" className="nav-cta" onClick={closeMenu}>
                contact
              </a>
            ) : (
              <Link to="/#contact" className="nav-cta" onClick={closeMenu}>
                contact
              </Link>
            )}
          </li>
        </ul>

        <div className="nav-right">
          <button
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            <svg className="icon-sun" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <path fill="currentColor" d="M12 4.5a1 1 0 0 1-1-1V2a1 1 0 1 1 2 0v1.5a1 1 0 0 1-1 1Zm0 17a1 1 0 0 1-1-1V19a1 1 0 1 1 2 0v1.5a1 1 0 0 1-1 1ZM4.5 13H2a1 1 0 1 1 0-2h2.5a1 1 0 1 1 0 2Zm17.5 0h-2.5a1 1 0 1 1 0-2H22a1 1 0 1 1 0 2ZM6.34 7.34a1 1 0 0 1-.71-.29L4.6 5.98a1 1 0 1 1 1.42-1.42l1.03 1.04a1 1 0 0 1-.71 1.7Zm12.32 12.32a1 1 0 0 1-.71-.3l-1.03-1.03a1 1 0 1 1 1.42-1.42l1.03 1.03a1 1 0 0 1-.71 1.72ZM5.31 19.66a1 1 0 0 1-.71-1.72l1.03-1.03a1 1 0 1 1 1.42 1.42l-1.03 1.03a1 1 0 0 1-.71.3Zm12.32-12.32a1 1 0 0 1-.71-1.71l1.03-1.03a1 1 0 1 1 1.42 1.41l-1.03 1.04a1 1 0 0 1-.71.29ZM12 17.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Z" />
            </svg>
            <svg className="icon-moon" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <path fill="currentColor" d="M20.7 14.9a1 1 0 0 0-1.07-.26 7.5 7.5 0 0 1-9.27-9.27 1 1 0 0 0-1.3-1.24A9.5 9.5 0 1 0 21.7 15.9a1 1 0 0 0-1-.99Z" />
            </svg>
          </button>

          <button
            className="nav-toggle"
            aria-expanded={isOpen}
            aria-controls="navLinks"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}
