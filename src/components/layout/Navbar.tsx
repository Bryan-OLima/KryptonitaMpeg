import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home',          to: '/'                  },
  { label: 'Dashboard',     to: '/dashboard'         },
];



const Navbar: React.FC = () => (
  <div className="flex items-center gap-2">
    {NAV_ITEMS.map((item, idx) => (
      <React.Fragment key={item.to}>
        {idx > 0 && (
          <span className="font-pixel text-white/10 select-none px-2" style={{ fontSize: '0.4rem' }}>•</span>
        )}
        <NavLink
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            [
              'font-pixel transition-all duration-300 px-2 py-1 hover:text-white',
              isActive
                ? 'nav-item-active'
                : 'nav-item text-white/40',
            ].join(' ')
          }
          style={{ fontSize: '0.65rem', letterSpacing: '0.12em' }}
        >
          {item.label.toUpperCase()}
        </NavLink>
      </React.Fragment>
    ))}
  </div>
);

export default Navbar;
