import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/Skill', label: 'Skill' },
    { path: '/contact', label: 'Contact' },
  ];

  useEffect(() => {
    // Slide-in effect on mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav
      className={`bg-black shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50 transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
      }`}
    >
      <h1 className="text-2xl font-extrabold text-white tracking-wide">Portfolio</h1>
      <div className="space-x-6">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive ? 'page' : undefined}
              className={`transition-all duration-300 ease-in-out font-medium ${
                isActive
                  ? 'text-white underline underline-offset-4'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
