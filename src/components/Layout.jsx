import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollContext } from './ScrollContext.jsx';
import { useScrollTracking } from '../hooks/useScrollTracking.js';
import ProgressBar from './ProgressBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import BackToTop from './BackToTop.jsx';
import { navItems } from '../data/content.js';

const HOME_SECTION_IDS = navItems.map((item) => item.id).concat('contact');

export default function Layout() {
  const location = useLocation();
  const sectionIds = location.pathname === '/' ? HOME_SECTION_IDS : [];
  const scroll = useScrollTracking(sectionIds);

  // Smooth-scroll to an in-page hash on navigation (e.g. coming from
  // /projects back to /#about), and reset scroll on a plain route change.
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        return;
      }
    }
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash]);

  return (
    <ScrollContext.Provider value={scroll}>
      <ProgressBar />
      <Header />
      <main id="top">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </ScrollContext.Provider>
  );
}
