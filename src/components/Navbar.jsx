import React from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Explore Events' },
  { id: 'clubs', label: 'Clubs & Societies' },
  { id: 'venues', label: 'Venues & Schedule' },
  { id: 'registrations', label: 'My Registrations' },
  { id: 'host', label: '+ Host Event' }
];

export default function Navbar({ activePage, onNavigate, registeredCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark cp-navbar sticky-top py-2">
      <div className="container">
        <button
          type="button"
          className="navbar-brand btn btn-link text-decoration-none d-flex align-items-center gap-2 p-0"
          onClick={() => onNavigate('home')}
        >
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="9" fill="#D97706" />
            <path
              d="M9 19H14L17 11L20 25L23 17H27"
              stroke="#141821"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="text-start">
            <span className="font-serif fw-bold fs-4 text-white d-block lh-1">CampusPulse</span>
            <span className="font-mono text-warning" style={{ fontSize: '0.66rem', letterSpacing: '0.08em' }}>
              RV UNIVERSITY PORTAL
            </span>
          </div>
        </button>

        <button
          className="navbar-toggler border-secondary"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#campusPulseNav"
          aria-controls="campusPulseNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="campusPulseNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1 mt-3 mt-lg-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li className="nav-item" key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`cp-nav-pill d-flex align-items-center gap-2 ${isActive ? 'active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {item.id === 'registrations' && (
                      <span
                        className={`badge rounded-pill font-mono ${
                          isActive ? 'bg-dark text-white' : 'bg-warning text-dark'
                        }`}
                      >
                        {registeredCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
