import { useMemo } from 'react';

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);
  return (
    <footer className="site-footer">
      <p>&copy; {year} Dorra Guesmi. Built with care.</p>
    </footer>
  );
}
