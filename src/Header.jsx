import React from 'react';

const Header = ({ title = 'Pickleball Booking', links = [
  { to: '/', label: 'Home' },
  { to: '/courts', label: 'Courts' },
  { to: '/book', label: 'Bookings' },
  { to: '/contact', label: 'Contact' },
] }) => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <div style={styles.logo} aria-hidden>
            🏓
          </div>
          <h1 style={styles.title}>{title}</h1>
        </div>

        <nav>
          <ul style={styles.navList}>
            {links.map((l) => (
              <li key={l.to} style={styles.navItem}>
                <a href={l.to} style={styles.link}>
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

const styles = {
  header: {
    background: 'linear-gradient(90deg, #6282cc, #0b2545)',
    color: '#fff',
    padding: '12px 0',
    boxShadow: '0 2px 6px rgba(2,6,23,0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  container: {
    width: '92%',
    maxWidth: 1100,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  brand: { display: 'flex', alignItems: 'center', gap: 12 },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 8,
    background: 'rgba(255,255,255,0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20
  },
  title: { fontSize: 18, margin: 0, fontWeight: 600 },
  navList: {
    listStyle: 'none',
    display: 'flex',
    gap: 18,
    margin: 0,
    padding: 0,
    alignItems: 'center',
    hover:"rgba(255,255,255,0.1)"
  },
  navItem: {},
  link: {
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    fontSize: 14,
    padding: '6px 10px',
    borderRadius: 6
  }
};

export default Header;
