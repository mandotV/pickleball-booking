import React from 'react';

const Header = ({ title = 'Pickleball Booking', links = [
  { to: '/', label: 'Home' },
  { to: '/bookings', label: 'Bookings' },
  { to: '/contactUs', label: 'Contact Us' },
  { to: '/login', label: 'Login' },
] }) => {
  return (
    <header className="bg-gradient-to-r from-[#6282cc] to-[#0b2545] text-white shadow-[0_2px_6px_rgba(2,6,23,0.3)] sticky top-0 z-50">
      <div className="w-[92%] max-w-[1100px] mx-auto flex items-center justify-between py-1.5"> {/* Reduced py-3 to py-1.5 */}
        
        <div className="flex items-center gap-3">
          
          <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center text-base" aria-hidden>
            🏓
          </div>
          <div className="text-lg font-semibold m-0">{title}</div>
        </div>

        <nav>
          <ul className="list-none flex items-center gap-4 m-0 p-0">
            {links.map((l) => (
              <li key={l.to}>
                <a 
                  href={l.to} 
                  className="text-white/90 no-underline text-xs px-2 py-1 rounded-md hover:bg-white/10 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
      </div>
    </header>
  );
};

export default Header;
