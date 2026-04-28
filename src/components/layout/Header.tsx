import React from 'react';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../shared/BrandLogo';
import { useAuthContext } from '../../context/AuthContext';
import Navbar, { NAV_ITEMS } from './Navbar';

const Header: React.FC = () => {
  const { logout } = useAuthContext();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      {/* Header fixado no topo */}
      <header className="fixed top-0 left-0 right-0 z-[100] w-full px-6 md:px-12 py-4 flex items-center justify-between bg-[#00040e]/80 backdrop-blur-lg border-b border-white/5">
        {/* Logo (Esquerda) */}
        <div className="flex items-center">
          <BrandLogo cassetteWidth={42} nameSize="0.45rem" mpegSize="0.85rem" horizontal />
        </div>

        {/* Desktop Navbar (Centro) */}
        <div className="hidden xl:block absolute left-1/2 -translate-x-1/2">
          <Navbar />
        </div>

        {/* Mobile Hamburger Button - Agora dentro do header para seguir o scroll */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden text-yellow-500 z-[200] p-2 hover:bg-white/5 rounded-lg transition-colors"
          aria-label="Menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>

        {/* Espaçador para manter o equilíbrio no desktop */}
        <div className="hidden xl:block w-[150px]" />
      </header>

      {/* Espaçador para o conteúdo não ficar embaixo do header fixo */}
      <div className="h-[72px] w-full" />

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#00040e]/95 backdrop-blur-md z-[150] xl:hidden transition-all duration-300 flex flex-col items-center justify-center gap-8 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `font-pixel text-lg tracking-widest ${isActive ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-gray-400'}`
            }
          >
            {item.label.toUpperCase()}
          </NavLink>
        ))}

        <div className="w-12 h-px bg-gray-800 my-4" />

        <button
          onClick={() => {
            setIsOpen(false);
            void logout();
          }}
          className="font-pixel text-sm text-pink-500 hover:text-pink-400 transition-colors"
        >
          LOGOUT (SAIR)
        </button>
      </div>
    </>
  );
};

export default Header;
