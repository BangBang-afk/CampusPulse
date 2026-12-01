import { useState } from 'react';
import { Crest, LogoutIcon, PlusIcon } from './icons';
import NotificationBell from './NotificationBell';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Events' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'venues', label: 'Venues' },
  { id: 'registrations', label: 'Passbook' },
  { id: 'about', label: 'About' }
];

export default function Navbar({
  activePage,
  onNavigate,
  registeredCount,
  user,
  onLogout,
  notifications,
  unreadCount,
  onMarkAllRead,
  onMarkRead
}) {
  const [open, setOpen] = useState(false);

  const go = (pageId) => {
    onNavigate(pageId);
    setOpen(false);
  };

  return (
    <header className="cp-navbar sticky-top py-2">
      <nav className="container" aria-label="Primary">
        <div className="cp-nav-row">
          <button type="button" className="cp-brand" onClick={() => go('home')}>
            <Crest size={38} />
            <span>
              <span className="cp-brand-name">CampusPulse</span>
              <span className="cp-brand-sub">University Portal</span>
            </span>
          </button>

          <div className="cp-nav-actions">
            <NotificationBell
              notifications={notifications}
              unreadCount={unreadCount}
              onMarkAllRead={onMarkAllRead}
              onMarkRead={onMarkRead}
            />

            {user ? (
              <>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost-light d-flex align-items-center gap-2"
                  onClick={() => go('dashboard')}
                  title="Open your student dashboard"
                >
                  <span
                    className="avatar"
                    style={{ width: 24, height: 24, fontSize: '0.72rem' }}
                    aria-hidden="true"
                  >
                    {user.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="d-none d-md-inline">{user.name.split(' ')[0]}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost-light"
                  onClick={onLogout}
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogoutIcon width={15} height={15} />
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-soft"
                onClick={() => go('login')}
                aria-label="Student sign in"
              >
                Sign In
              </button>
            )}

            <button
              className="cp-nav-toggler"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="cpNavLinks"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="cp-nav-toggler-bar" />
              <span className="cp-nav-toggler-bar" />
              <span className="cp-nav-toggler-bar" />
            </button>
          </div>

          <ul className={`cp-nav-links list-unstyled mb-0 ${open ? 'open' : ''}`} id="cpNavLinks">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className={`cp-nav-pill ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                    {item.id === 'registrations' && registeredCount > 0 && (
                      <span className="cp-nav-count ms-2">{registeredCount}</span>
                    )}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => go('host')}
                className="btn btn-sm btn-accent d-inline-flex align-items-center gap-1"
              >
                <PlusIcon width={14} height={14} />
                Host Event
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
