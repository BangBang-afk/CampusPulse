import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import CreateEventForm from './components/CreateEventForm';
import {
  INITIAL_EVENTS,
  CATEGORIES,
  CLUBS_DATA,
  VENUES_DATA
} from './data/initialEvents';

const STORAGE_KEYS = {
  EVENTS: 'campuspulse_events_v2',
  REGISTRATIONS: 'campuspulse_registrations_v2',
  FOLLOWED_CLUBS: 'campuspulse_followed_clubs_v2'
};

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace('#/', '');
    return ['home', 'events', 'clubs', 'venues', 'registrations', 'host'].includes(hash)
      ? hash
      : 'home';
  });

  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
      return saved ? JSON.parse(saved) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  const [registeredIds, setRegisteredIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
      return saved ? JSON.parse(saved) : ['evt-102'];
    } catch {
      return ['evt-102'];
    }
  });

  const [followedClubIds, setFollowedClubIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FOLLOWED_CLUBS);
      return saved ? JSON.parse(saved) : ['club-1'];
    } catch {
      return ['club-1'];
    }
  });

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
    const onHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['home', 'events', 'clubs', 'venues', 'registrations', 'host'].includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (pageId) => {
    window.location.hash = `#/${pageId}`;
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (text, variant = 'success') => {
    setAlertMessage({ text, variant });
  };

  const handleToggleRegister = (eventId) => {
    const target = events.find((e) => e.id === eventId);
    if (!target) return;

    const alreadyRegistered = registeredIds.includes(eventId);
    if (alreadyRegistered) {
      setRegisteredIds((prev) => prev.filter((id) => id !== eventId));
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId ? { ...e, seatsLeft: Math.min(e.totalSeats, e.seatsLeft + 1) } : e
        )
      );
      showToast(`Cancelled RSVP for "${target.title}".`, 'warning');
    } else {
      if (target.seatsLeft <= 0) {
        showToast('No seats remaining for this event.', 'danger');
        return;
      }
      setRegisteredIds((prev) => [...prev, eventId]);
      setEvents((prev) =>
        prev.map((e) => (e.id === eventId ? { ...e, seatsLeft: Math.max(0, e.seatsLeft - 1) } : e))
      );
      showToast(`Confirmed registration for "${target.title}".`, 'success');
    }
  };

  const handleCreateEvent = (newEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
    navigateTo('events');
    showToast(`Published "${newEvent.title}" to the campus catalog.`, 'success');
  };

  const handleDeleteEvent = (eventId) => {
    const target = events.find((e) => e.id === eventId);
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    setRegisteredIds((prev) => prev.filter((id) => id !== eventId));
    if (selectedEventModal?.id === eventId) setSelectedEventModal(null);
    if (target) showToast(`Removed "${target.title}" from catalog.`, 'secondary');
  };

  const handleToggleFollowClub = (clubId, clubName) => {
    const exists = followedClubIds.includes(clubId);
    setFollowedClubIds((prev) =>
      exists ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );
    showToast(
      exists ? `Unfollowed ${clubName}.` : `Following ${clubName} for event alerts.`,
      'info'
    );
  };

  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.EVENTS);
    localStorage.removeItem(STORAGE_KEYS.REGISTRATIONS);
    localStorage.removeItem(STORAGE_KEYS.FOLLOWED_CLUBS);
    setEvents(INITIAL_EVENTS);
    setRegisteredIds(['evt-102']);
    setFollowedClubIds(['club-1']);
    setSearchQuery('');
    setSelectedCategory('All');
    setOnlyOpenSeats(false);
    showToast('Demo dataset restored to initial RV University events.', 'info');
  };

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events
      .filter((ev) => {
        const matchesCat = selectedCategory === 'All' || ev.category === selectedCategory;
        const matchesSeats = !onlyOpenSeats || ev.seatsLeft > 0;
        const matchesQuery =
          !q ||
          ev.title.toLowerCase().includes(q) ||
          ev.organizer.toLowerCase().includes(q) ||
          ev.venue.toLowerCase().includes(q);
        return matchesCat && matchesSeats && matchesQuery;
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

  const totalSeatsRemaining = useMemo(
    () => events.reduce((acc, item) => acc + item.seatsLeft, 0),
    [events]
  );

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        registeredCount={registeredIds.length}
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

      <main className="flex-grow-1">
        {activePage === 'home' && (
          <>
            <section className="cp-hero py-5">
              <div className="container py-2">
                <div className="row align-items-center g-4">
                  <div className="col-lg-8">
                    <span className="badge bg-warning text-dark font-mono mb-3 px-3 py-2">
                      CS1309 WEB TECHNOLOGY • ACADEMIC YEAR 2026–27
                    </span>
                    <h1 className="font-serif display-5 fw-bold mb-3">
                      Every Hackathon, Workshop &amp; Campus Showcase in One Place.
                    </h1>
                    <p className="lead text-light opacity-75 mb-4">
                      Discover student-led clubs, reserve live seats with instant pass generation,
                      and publish departmental events across RV University.
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('events')}
                        className="btn btn-warning fw-semibold px-4 py-2"
                      >
                        Browse All Events
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('host')}
                        className="btn btn-outline-light px-4 py-2"
                      >
                        + Host New Event
                      </button>
                      <button
                        type="button"
                        onClick={handleResetDemoData}
                        className="btn btn-outline-secondary text-light px-3 py-2"
                      >
                        Reset Demo Data
                      </button>
                    </div>
                  </div>

                  <div className="col-lg-4">
                    <div className="row g-3">
                      <div className="col-6">
                        <div className="p-3 rounded-3 border border-secondary bg-dark bg-opacity-50">
                          <div className="font-serif fs-2 fw-bold text-warning">{events.length}</div>
                          <div className="small text-light opacity-75">Active Events</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-3 rounded-3 border border-secondary bg-dark bg-opacity-50">
                          <div className="font-serif fs-2 fw-bold text-white">
                            {totalSeatsRemaining}
                          </div>
                          <div className="small text-light opacity-75">Open Seats</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-3 rounded-3 border border-secondary bg-dark bg-opacity-50">
                          <div className="font-serif fs-2 fw-bold text-white">
                            {CLUBS_DATA.length}
                          </div>
                          <div className="small text-light opacity-75">Student Clubs</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-3 rounded-3 border border-secondary bg-dark bg-opacity-50">
                          <div className="font-serif fs-2 fw-bold text-warning">
                            {registeredIds.length}
                          </div>
                          <div className="small text-light opacity-75">Your Passes</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="container py-5">
              <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                  <span className="font-mono small text-uppercase text-muted">Curated Lineup</span>
                  <h2 className="font-serif fw-bold mb-0">Upcoming Campus Highlights</h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('events')}
                  className="btn btn-sm btn-outline-dark"
                >
                  View Full Catalog →
                </button>
              </div>
              <div className="row g-4">
                {events.slice(0, 3).map((ev) => (
                  <div className="col-12 col-md-6 col-lg-4" key={ev.id}>
                    <EventCard
                      event={ev}
                      isRegistered={registeredIds.includes(ev.id)}
                      onToggleRegister={handleToggleRegister}
                      onSelectEvent={setSelectedEventModal}
                    />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === 'events' && (
          <section className="container py-5">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div>
                <span className="font-mono small text-uppercase text-muted">Live Directory</span>
                <h2 className="font-serif fw-bold mb-0">Explore University Events</h2>
              </div>
              <button
                type="button"
                onClick={handleResetDemoData}
                className="btn btn-sm btn-outline-secondary"
              >
                Reset Demo Data
              </button>
            </div>

            <div className="cp-card p-3 p-md-4 mb-4">
              <div className="row g-3 align-items-center">
                <div className="col-lg-5">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by event title, organizing club, or venue..."
                    className="form-control"
                  />
                </div>
                <div className="col-lg-4 d-flex flex-wrap gap-1">
                  {['All', ...CATEGORIES].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`cp-filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="col-lg-3 d-flex align-items-center justify-content-lg-end gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="form-select form-select-sm w-auto"
                  >
                    <option value="date">Sort: Earliest Date</option>
                    <option value="seats">Sort: Most Seats</option>
                    <option value="title">Sort: A–Z Title</option>
                  </select>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="openSeatsSwitch"
                      checked={onlyOpenSeats}
                      onChange={(e) => setOnlyOpenSeats(e.target.checked)}
                    />
                    <label className="form-check-label small" htmlFor="openSeatsSwitch">
                      Open only
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="cp-card p-5 text-center">
                <h5 className="font-serif fw-bold">No matching events found</h5>
                <p className="text-muted small mb-3">
                  Try clearing your search query or switching back to all categories.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-oxford"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setOnlyOpenSeats(false);
                  }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {filteredEvents.map((ev) => (
                  <div className="col-12 col-md-6 col-lg-4" key={ev.id}>
                    <EventCard
                      event={ev}
                      isRegistered={registeredIds.includes(ev.id)}
                      onToggleRegister={handleToggleRegister}
                      onDelete={handleDeleteEvent}
                      onSelectEvent={setSelectedEventModal}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'clubs' && (
          <section className="container py-5">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div>
                <span className="font-mono small text-uppercase text-muted">Student Chapters</span>
                <h2 className="font-serif fw-bold mb-0">Clubs &amp; Academic Societies</h2>
              </div>
              <div className="d-flex gap-1 flex-wrap">
                {['All', 'Technical', 'Workshop', 'Cultural'].map((dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setClubDomainFilter(dom)}
                    className={`cp-filter-pill ${clubDomainFilter === dom ? 'active' : ''}`}
                  >
                    {dom}
                  </button>
                ))}
              </div>
            </div>

            <div className="row g-4">
              {CLUBS_DATA.filter(
                (c) => clubDomainFilter === 'All' || c.domain === clubDomainFilter
              ).map((club) => {
                const isFollowing = followedClubIds.includes(club.id);
                return (
                  <div className="col-md-6" key={club.id}>
                    <div className="cp-card p-4 h-100 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className={`badge rounded-pill badge-cat-${club.domain}`}>
                          {club.domain}
                        </span>
                        <span className="font-mono small text-muted">{club.members} Members</span>
                      </div>
                      <h4 className="font-serif fw-bold mb-2">{club.name}</h4>
                      <p className="text-muted small mb-3 flex-grow-1">{club.tagline}</p>
                      <div className="small text-secondary mb-3">
                        <div>
                          <strong className="text-dark">Faculty Advisor:</strong> {club.advisor}
                        </div>
                        <div>
                          <strong className="text-dark">Student Lead:</strong> {club.lead} •{' '}
                          {club.room}
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleFollowClub(club.id, club.name)}
                          className={`btn btn-sm ${
                            isFollowing ? 'btn-oxford' : 'btn-outline-dark'
                          }`}
                        >
                          {isFollowing ? '✓ Following' : '+ Follow Club'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery(club.name);
                            setSelectedCategory('All');
                            navigateTo('events');
                          }}
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Filter Club Events
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activePage === 'venues' && (
          <section className="container py-5">
            <div className="mb-4">
              <span className="font-mono small text-uppercase text-muted">Campus Infrastructure</span>
              <h2 className="font-serif fw-bold mb-0">Venues &amp; Master Timetable</h2>
            </div>

            <div className="row g-4 mb-5">
              {VENUES_DATA.map((v) => (
                <div className="col-md-6 col-lg-3" key={v.id}>
                  <div className="cp-card p-4 h-100">
                    <span className="font-mono badge bg-light text-dark border mb-2">
                      Cap: {v.capacity}
                    </span>
                    <h5 className="font-serif fw-bold mb-1">{v.name}</h5>
                    <div className="small text-muted mb-2">{v.block}</div>
                    <p className="small text-secondary mb-0">{v.facilities}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cp-card p-4">
              <h4 className="font-serif fw-bold mb-3">Chronological Event Schedule</h4>
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr className="font-mono small text-muted">
                      <th>DATE &amp; TIME</th>
                      <th>EVENT</th>
                      <th>CATEGORY</th>
                      <th>VENUE</th>
                      <th>SEATS LEFT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...events]
                      .sort((a, b) => a.date.localeCompare(b.date))
                      .map((ev) => (
                        <tr key={ev.id}>
                          <td className="font-mono small">
                            {ev.date} <span className="text-muted">{ev.time}</span>
                          </td>
                          <td className="fw-semibold">{ev.title}</td>
                          <td>
                            <span className={`badge rounded-pill badge-cat-${ev.category}`}>
                              {ev.category}
                            </span>
                          </td>
                          <td className="small text-muted">{ev.venue}</td>
                          <td className="font-mono small">
                            {ev.seatsLeft}/{ev.totalSeats}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {activePage === 'registrations' && (
          <section className="container py-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
              <div>
                <span className="font-mono small text-uppercase text-muted">Student Passbook</span>
                <h2 className="font-serif fw-bold mb-0">
                  My Registrations ({registeredEvents.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('events')}
                className="btn btn-sm btn-oxford"
              >
                + Discover More Events
              </button>
            </div>

            {registeredEvents.length === 0 ? (
              <div className="cp-card p-5 text-center">
                <h5 className="font-serif fw-bold">No active passes yet</h5>
                <p className="text-muted small mb-3">
                  Reserve your seat on any campus event to generate a digital admission pass.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('events')}
                  className="btn btn-sm btn-oxford"
                >
                  Explore Events
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {registeredEvents.map((ev, idx) => (
                  <div className="col-md-6" key={ev.id}>
                    <div className="cp-card p-4 h-100 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="font-mono badge bg-dark text-warning">
                          PASS #CP-2026-{101 + idx}
                        </span>
                        <span className={`badge rounded-pill badge-cat-${ev.category}`}>
                          {ev.category}
                        </span>
                      </div>
                      <h4 className="font-serif fw-bold mb-2">{ev.title}</h4>
                      <p className="small text-muted mb-3">
                        {ev.date} • {ev.time || '10:00 AM'} • {ev.venue}
                      </p>
                      <div className="ticket-divider" />
                      <div className="d-flex justify-content-between align-items-center mt-auto">
                        <span className="font-mono small text-success fw-semibold">
                          ● CONFIRMED ENTRY
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleRegister(ev.id)}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Cancel RSVP
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'host' && (
          <section className="container py-5">
            <CreateEventForm
              onCreateEvent={handleCreateEvent}
              onCancel={() => navigateTo('events')}
            />
          </section>
        )}
      </main>

      {selectedEventModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(20, 24, 33, 0.6)' }}
          onClick={() => setSelectedEventModal(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 rounded-4 p-2">
              <div className="modal-header border-0">
                <span className={`badge rounded-pill badge-cat-${selectedEventModal.category}`}>
                  {selectedEventModal.category}
                </span>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedEventModal(null)}
                />
              </div>
              <div className="modal-body">
                <h4 className="font-serif fw-bold mb-2">{selectedEventModal.title}</h4>
                <p className="text-muted small mb-3">{selectedEventModal.description}</p>
                <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
                  <li>
                    <strong>Date &amp; Time:</strong> {selectedEventModal.date} ({selectedEventModal.time})
                  </li>
                  <li>
                    <strong>Venue:</strong> {selectedEventModal.venue}
                  </li>
                  <li>
                    <strong>Organizer:</strong> {selectedEventModal.organizer}
                  </li>
                  <li>
                    <strong>Seat Availability:</strong> {selectedEventModal.seatsLeft} /{' '}
                    {selectedEventModal.totalSeats}
                  </li>
                </ul>
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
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
      )}

      <footer className="bg-dark text-light py-4 mt-5">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2 small">
          <span>
            <strong>CampusPulse</strong> — School of Computer Science &amp; Engineering, RV University
          </span>
          <span className="font-mono text-secondary">
            Shubang • Namya • Aryan • Aarush | Guide: Dr. Raghu R
          </span>
        </div>
      </footer>
    </div>
  );
}
