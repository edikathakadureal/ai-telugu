import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Search, Moon } from 'lucide-react';
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = [
    { name: 'Home', path: '/' },
    { name: 'Videos', path: '/videos' },
    { name: 'AI Prompts', path: '/prompts' },
    { name: 'Downloads', path: '/downloads' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-emerald-400">
          🤖 AI Telugu Guruji
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? 'text-emerald-400'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <a
          href="https://youtube.com/@aiteluguguruji"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:scale-105 hover:bg-emerald-400"
        >
          Subscribe
        </a>
      </div>
    </header>
  );
}

export default Navbar;
