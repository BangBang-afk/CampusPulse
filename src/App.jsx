import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import ClubsPage from './pages/ClubsPage';
import VenuesPage from './pages/VenuesPage';
import PassbookPage from './pages/PassbookPage';
import HostPage from './pages/HostPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import {
  INITIAL_EVENTS,
  CATEGORIES,
  CLUBS_DATA,
  VENUES_DATA,
  ANNOUNCEMENTS
} from './data/initialEvents';
import { formatEventDate, seatsLeftLabel } from './lib/format';

const STORAGE_KEYS = {
  EVENTS: 'campuspulse_events_v3',
  REGISTRATIONS: 'campuspulse_registrations_v3',
  FOLLOWED_CLUBS: 'campuspulse_followed_clubs_v3',
  USER: 'campuspulse_user_v3',
  READ_NOTICES: 'campuspulse_read_notices_v3',
  DISMISSED_NOTICE: 'campuspulse_dismissed_notice_v3'
};

const PAGES = ['home', 'events', 'clubs', 'venues', 'registrations', 'host', 'about', 'login', 'dashboard'];

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function pageFromHash() {
  const raw = window.location.hash.replace('#/', '').trim();
  if (raw === 'passbook') return 'registrations';
  return PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(pageFromHash);
  const [events, setEvents] = useState(() => readJSON(STORAGE_KEYS.EVENTS, INITIAL_EVENTS));
  const [registeredIds, setRegisteredIds] = useState(() => readJSON(STORAGE_KEYS.REGISTRATIONS, []));
  const [followedClubIds, setFollowedClubIds] = useState(() => readJSON(STORAGE_KEYS.FOLLOWED_CLUBS, []));
  const [user, setUser] = useState(() => readJSON(STORAGE_KEYS.USER, null));
  const [readNoticeIds, setReadNoticeIds] = useState(() => readJSON(STORAGE_KEYS.READ_NOTICES, []));
  const [dismissedNoticeId, setDismissedNoticeId] = useState(() =>
    readJSON(STORAGE_KEYS.DISMISSED_NOTICE, null)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyOpenSeats, setOnlyOpenSeats] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  const [clubDomainFilter, setClubDomainFilter] = useState('All');
  const [selectedEventModal, setSelectedEventModal] = useState(null);
  const [alertMessage, setAlertMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registeredIds));
  }, [registeredIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FOLLOWED_CLUBS, JSON.stringify(followedClubIds));
  }, [followedClubIds]);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.USER);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.READ_NOTICES, JSON.stringify(readNoticeIds));
  }, [readNoticeIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DISMISSED_NOTICE, JSON.stringify(dismissedNoticeId));
  }, [dismissedNoticeId]);

  useEffect(() => {
    const onHashChange = () => setActivePage(pageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (pageId) => {
    const target = pageId === 'passbook' ? 'registrations' : pageId;
    window.location.hash = `#/${target}`;
    setActivePage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (text, variant = 'success') => setAlertMessage({ text, variant });

  const handleToggleRegister = (eventId) => {
    const target = events.find((ev) => ev.id === eventId);
    if (!target) return;

    if (registeredIds.includes(eventId)) {
      setRegisteredIds((prev) => prev.filter((id) => id !== eventId));
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === eventId ? { ...ev, seatsLeft: Math.min(ev.totalSeats, ev.seatsLeft + 1) } : ev
        )
      );
      showToast(`Cancelled RSVP for "${target.title}".`, 'warning');
      return;
    }

    if (target.seatsLeft <= 0) {
      showToast('No seats remaining for this event.', 'danger');
      return;
    }

    setRegisteredIds((prev) => [...prev, eventId]);
    setEvents((prev) =>
      prev.map((ev) => (ev.id === eventId ? { ...ev, seatsLeft: Math.max(0, ev.seatsLeft - 1) } : ev))
    );
    showToast(`Confirmed registration for "${target.title}".`, 'success');
  };

  const handleCreateEvent = (newEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
    navigateTo('events');
    showToast(`Published "${newEvent.title}" to the campus catalogue.`, 'success');
  };

  const handleDeleteEvent = (eventId) => {
    const target = events.find((ev) => ev.id === eventId);
    setEvents((prev) => prev.filter((ev) => ev.id !== eventId));
    setRegisteredIds((prev) => prev.filter((id) => id !== eventId));
    if (selectedEventModal?.id === eventId) setSelectedEventModal(null);
    if (target) showToast(`Removed "${target.title}" from the catalogue.`, 'secondary');
  };

  const handleToggleFollowClub = (clubId, clubName) => {
    const exists = followedClubIds.includes(clubId);
    setFollowedClubIds((prev) =>
      exists ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );
    showToast(exists ? `Unfollowed ${clubName}.` : `Following ${clubName} for event alerts.`, 'info');
  };

  const handleResetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    setEvents(INITIAL_EVENTS);
    setRegisteredIds([]);
    setFollowedClubIds([]);
    setReadNoticeIds([]);
    setDismissedNoticeId(null);
    setSearchQuery('');
    setSelectedCategory('All');
    setOnlyOpenSeats(false);
    setSortBy('date');
    setClubDomainFilter('All');
    setSelectedEventModal(null);
    showToast('Demo dataset restored to the seeded RV University catalogue.', 'info');
  };

  const handleSignIn = (profile) => {
    setUser(profile);
    setActivePage('dashboard');
    window.location.hash = '#/dashboard';
    showToast(`Welcome, ${profile.name.split(' ')[0]}. Your passbook is synced.`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setUser(null);
    showToast('Signed out. Your passes remain on this device.', 'secondary');
    navigateTo('home');
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    navigateTo('events');
  };

  const handleFilterClubEvents = (clubName) => {
    setSearchQuery(clubName);
    setSelectedCategory('All');
    navigateTo('events');
  };

  const markNoticeRead = (id) =>
    setReadNoticeIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

  const markAllNoticesRead = () => setReadNoticeIds(ANNOUNCEMENTS.map((item) => item.id));

  const notifications = useMemo(
    () => ANNOUNCEMENTS.map((item) => ({ ...item, read: readNoticeIds.includes(item.id) })),
    [readNoticeIds]
  );

  const unreadCount = notifications.filter((item) => !item.read).length;

  const homeAnnouncement = useMemo(() => {
    if (dismissedNoticeId) return null;
    return ANNOUNCEMENTS.find((item) => item.pinned) || ANNOUNCEMENTS[0];
  }, [dismissedNoticeId]);

  const visibleEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events
      .filter((ev) => {
        const matchesCategory = selectedCategory === 'All' || ev.category === selectedCategory;
        const matchesSeats = !onlyOpenSeats || ev.seatsLeft > 0;
        const matchesQuery =
          !q ||
          ev.title.toLowerCase().includes(q) ||
          ev.organizer.toLowerCase().includes(q) ||
          ev.venue.toLowerCase().includes(q);
        return matchesCategory && matchesSeats && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'seats') return b.seatsLeft - a.seatsLeft;
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return a.date.localeCompare(b.date);
      });
  }, [events, searchQuery, selectedCategory, onlyOpenSeats, sortBy]);

  const registeredEvents = useMemo(
    () => events.filter((ev) => registeredIds.includes(ev.id)),
    [events, registeredIds]
  );

  const visibleClubs = useMemo(
    () =>
      CLUBS_DATA.filter(
        (club) => clubDomainFilter === 'All' || club.domain === clubDomainFilter
      ),
    [clubDomainFilter]
  );

  const renderPage = () => {
    switch (activePage) {
      case 'events':
        return (
          <EventsPage
            events={events}
            visibleEvents={visibleEvents}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onlyOpenSeats={onlyOpenSeats}
            onToggleOpenSeats={setOnlyOpenSeats}
            sortBy={sortBy}
            onSortChange={setSortBy}
            registeredIds={registeredIds}
            onToggleRegister={handleToggleRegister}
            onSelectEvent={setSelectedEventModal}
            onReset={handleResetDemoData}
            onClearFilters={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setOnlyOpenSeats(false);
            }}
          />
        );

      case 'clubs':
        return (
          <ClubsPage
            clubs={visibleClubs}
            domainFilter={clubDomainFilter}
            onDomainChange={setClubDomainFilter}
            followedClubIds={followedClubIds}
            onToggleFollowClub={handleToggleFollowClub}
            onFilterClubEvents={handleFilterClubEvents}
          />
        );

      case 'venues':
        return (
          <VenuesPage
            venues={VENUES_DATA}
            events={events}
            registeredIds={registeredIds}
            onToggleRegister={handleToggleRegister}
            onSelectEvent={setSelectedEventModal}
          />
        );

      case 'registrations':
        return (
          <PassbookPage
            registeredEvents={registeredEvents}
            onToggleRegister={handleToggleRegister}
            onNavigate={navigateTo}
            user={user}
          />
        );

      case 'host':
        return <HostPage onCreateEvent={handleCreateEvent} onNavigate={navigateTo} />;

      case 'about':
        return <AboutPage onNotify={showToast} />;

      case 'login':
        return <LoginPage onSignIn={handleSignIn} onNavigate={navigateTo} currentUser={user} />;

      case 'dashboard':
        if (!user) {
          return (
            <section className="container py-5">
              <div className="panel p-5 text-center mx-auto" style={{ maxWidth: 560 }}>
                <h1 className="font-serif fw-bold fs-4 mb-2">Sign in to open your dashboard</h1>
                <p className="small text-muted-ink mb-3">
                  Your dashboard collects your passes, followed guilds, and campus notices in one place.
                </p>
                <button type="button" className="btn btn-oxford" onClick={() => navigateTo('login')}>
                  Student Sign In
                </button>
              </div>
            </section>
          );
        }
        return (
          <DashboardPage
            user={user}
            events={events}
            registeredEvents={registeredEvents}
            followedClubIds={followedClubIds}
            notifications={notifications}
            onNavigate={navigateTo}
            onToggleRegister={handleToggleRegister}
            onToggleFollowClub={handleToggleFollowClub}
            onLogout={handleSignOut}
          />
        );

      case 'home':
      default:
        return (
          <HomePage
            events={events}
            venues={VENUES_DATA}
            registeredIds={registeredIds}
            followedClubIds={followedClubIds}
            announcement={homeAnnouncement}
            onToggleRegister={handleToggleRegister}
            onSelectEvent={setSelectedEventModal}
            onNavigate={navigateTo}
            onReset={handleResetDemoData}
            onToggleFollowClub={handleToggleFollowClub}
            onFilterClubEvents={handleFilterClubEvents}
            onDismissAnnouncement={() => setDismissedNoticeId(homeAnnouncement?.id || 'all')}
            onSelectCategory={handleSelectCategory}
          />
        );
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        registeredCount={registeredIds.length}
        user={user}
        onLogout={handleSignOut}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAllRead={markAllNoticesRead}
        onMarkRead={markNoticeRead}
      />

      {alertMessage && (
        <div className="container mt-3">
          <div
            className={`alert alert-${alertMessage.variant} alert-dismissible fade show d-flex justify-content-between align-items-center mb-0 shadow-sm`}
            role="alert"
          >
            <span className="small fw-medium">{alertMessage.text}</span>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setAlertMessage(null)}
            />
          </div>
        </div>
      )}

      <main id="main" className="flex-grow-1">
        {renderPage()}
      </main>

      {selectedEventModal && (
        <div
          className="modal d-block"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(20, 24, 33, 0.6)' }}
          onClick={() => setSelectedEventModal(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 rounded-4 p-2">
              <div className="modal-header border-0">
                <span className={`chip chip-${selectedEventModal.category}`}>
                  <span className="chip-dot" aria-hidden="true" />
                  {selectedEventModal.category}
                </span>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSelectedEventModal(null)}
                />
              </div>

              <div className="modal-body">
                <h2 id="event-modal-title" className="font-serif fw-bold fs-4 mb-2">
                  {selectedEventModal.title}
                </h2>
                <p className="text-muted-ink small mb-3">{selectedEventModal.description}</p>

                <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
                  <li>
                    <strong>Date &amp; Time:</strong> {formatEventDate(selectedEventModal.date)} ·{' '}
                    {selectedEventModal.time}
                  </li>
                  <li>
                    <strong>Venue:</strong> {selectedEventModal.venue}
                  </li>
                  <li>
                    <strong>Organizer:</strong> {selectedEventModal.organizer}
                  </li>
                  <li>
                    <strong>Seat Availability:</strong> {seatsLeftLabel(selectedEventModal)}
                  </li>
                </ul>
              </div>

              <div className="modal-footer border-0 d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-sm btn-link text-danger text-decoration-none"
                  onClick={() => handleDeleteEvent(selectedEventModal.id)}
                >
                  Remove event
                </button>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-soft"
                    onClick={() => setSelectedEventModal(null)}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-oxford"
                    onClick={() => {
                      handleToggleRegister(selectedEventModal.id);
                      setSelectedEventModal(null);
                    }}
                  >
                    {registeredIds.includes(selectedEventModal.id) ? 'Cancel RSVP' : 'Register Now'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />
    </div>
  );
}
