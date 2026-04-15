import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'How It Works', path: '/#how-it-works' },
    { name: 'About', path: '/#about' }
  ];

  return (
    <nav className="h-16 px-12 sticky top-0 z-50 bg-white/70 backdrop-blur-sm flex items-center justify-between">
      <div className="flex items-center">
        <Link to="/" className="text-[20px] font-bold text-primary">CareerLens</Link>
      </div>

      <div className="flex items-center gap-8">
        {links.map((link) => {
          const isActive = location.pathname === link.path || (link.path === '/' && location.pathname === '');
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[15px] font-medium transition-colors ${
                isActive
                  ? 'text-primary border-b-2 border-primary py-[22px]'
                  : 'text-gray-700 hover:text-primary py-[22px] border-b-2 border-transparent'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center">
        <Link to="/profile" className="w-[38px] h-[38px] rounded-full bg-gradient-to-r from-primary to-cyan flex items-center justify-center hover:shadow-lg transition-shadow">
          <User size={20} color="white" strokeWidth={1.8} />
        </Link>
      </div>
    </nav>
  );
}
