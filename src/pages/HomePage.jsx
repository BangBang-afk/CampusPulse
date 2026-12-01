import EventCard from '../components/EventCard';
import SpotlightCard from '../components/SpotlightCard';
import ClubCard from '../components/ClubCard';
import { ArrowRightIcon, CalendarIcon, PlusIcon, RefreshIcon } from '../components/icons';
import { CATEGORIES, CLUBS_DATA } from '../data/initialEvents';
import { countVenueEvents, formatEventDate } from '../lib/format';

export default function HomePage({
  events,
  venues,
  registeredIds,
  followedClubIds,
  announcement,
  onToggleRegister,
  onSelectEvent,
  onNavigate,
  onReset,
  onToggleFollowClub,
  onFilterClubEvents,
  onDismissAnnouncement,
  onSelectCategory
}) {
  const totalSeats = events.reduce((sum, ev) => sum + Math.max(0, Number(ev.seatsLeft) || 0), 0);
  const spotlight = events.find((ev) => ev.featured) || events[0];
  const highlights = events.filter((ev) => ev.id !== spotlight?.id).slice(0, 3);
  const upcoming = [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);

  const stats = [
    { index: '01 / Schedule', value: events.length, label: 'Total Campus Events' },
    { index: '02 / Guilds', value: CLUBS_DATA.length, label: 'Active Clubs & Depts' },
    { index: '03 / Capacity', value: totalSeats, label: 'Available Seats' }
  ];

  return (
    <>
      <section className="cp-hero py-5">
        <div className="container py-3">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                University Dispatch • Autumn/Winter 2026
              </span>

              <h1 className="font-serif fw-bold mt-3 mb-3" style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.4rem)', lineHeight: 1.08 }}>
                Where Campus Ideas, Clubs &amp; Symposiums Converge.
              </h1>

              <p className="lead mb-4" style={{ color: 'rgba(246,244,239,0.78)', maxWidth: '56ch', fontSize: '1.02rem' }}>
                Discover department colloquia, hands-on engineering labs, student club hackathons, and
                cultural showcases — with live seat availability and instant digital student passes.
              </p>

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-light fw-semibold px-3 d-inline-flex align-items-center gap-2"
                  onClick={() => onNavigate('events')}
                >
                  Explore All Events
                  <ArrowRightIcon width={15} height={15} />
                </button>
                <button
                  type="button"
                  className="btn btn-accent px-3 d-inline-flex align-items-center gap-2"
                  onClick={() => onNavigate('host')}
                >
                  <PlusIcon width={15} height={15} />
                  Host Event
                </button>
                <button
                  type="button"
                  className="btn btn-ghost-light px-3 d-inline-flex align-items-center gap-2"
                  onClick={onReset}
                >
                  <RefreshIcon width={14} height={14} />
                  Reset Demo Data
                </button>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="row g-3">
                {stats.map((stat) => (
                  <div className="col-6" key={stat.index}>
                    <div className="stat-card">
                      <span className="stat-index">{stat.index}</span>
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
                <div className="col-6">
                  <button
                    type="button"
                    className="stat-card w-100 text-start border-0 d-flex flex-column"
                    style={{ background: 'rgba(217,119,6,0.12)', border: '1px solid rgba(217,119,6,0.4)' }}
                    onClick={() => onNavigate(registeredIds.length ? 'registrations' : 'events')}
                  >
                    <span className="stat-index">04 / Passbook</span>
                    <div className="stat-value text-warning">{registeredIds.length}</div>
                    <div className="stat-label d-flex align-items-center gap-1">
                      My Booked Passes
                      <ArrowRightIcon width={12} height={12} />
                    </div>
                  </button>
                </div>
                <div className="col-6">
                  <button
                    type="button"
                    className="stat-card w-100 text-start border-0 d-flex flex-column"
                    style={{ background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.14)' }}
                    onClick={() => onNavigate('clubs')}
                  >
                    <span className="stat-index">05 / Following</span>
                    <div className="stat-value">{followedClubIds.length}</div>
                    <div className="stat-label">Guilds Followed</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4">
        {announcement && (
          <div className="announcement-bar d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div className="d-flex align-items-start gap-2">
              <span className="chip chip-flag flex-shrink-0">{announcement.tag}</span>
              <div>
                <div className="fw-semibold small">{announcement.title}</div>
                <div className="small text-muted-ink">{announcement.body}</div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-link text-decoration-none small link-ink"
              onClick={onDismissAnnouncement}
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mt-4 mb-4">
          <div>
            <div className="section-eyebrow">Featured &amp; Upcoming</div>
            <h2 className="section-title">Flagship Spotlight &amp; Curated Highlights</h2>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-ink d-inline-flex align-items-center gap-2"
            onClick={() => onNavigate('events')}
          >
            Browse Full Directory
            <ArrowRightIcon width={14} height={14} />
          </button>
        </div>

        <SpotlightCard
          event={spotlight}
          isRegistered={registeredIds.includes(spotlight?.id)}
          onToggleRegister={onToggleRegister}
          onViewBrief={onSelectEvent}
        />

        <div className="row g-4 mt-1">
          {highlights.map((ev) => (
            <div className="col-12 col-md-6 col-lg-4" key={ev.id}>
              <EventCard
                event={ev}
                isRegistered={registeredIds.includes(ev.id)}
                onToggleRegister={onToggleRegister}
                onSelectEvent={onSelectEvent}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <div className="section-eyebrow">Student Organizations</div>
            <h2 className="section-title">Featured Clubs &amp; Academic Societies</h2>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-ink d-inline-flex align-items-center gap-2"
            onClick={() => onNavigate('clubs')}
          >
            Explore All Clubs ({CLUBS_DATA.length})
            <ArrowRightIcon width={14} height={14} />
          </button>
        </div>

        <div className="row g-4">
          {CLUBS_DATA.slice(0, 4).map((club) => (
            <div className="col-md-6 col-lg-3" key={club.id}>
              <ClubCard
                club={club}
                isFollowing={followedClubIds.includes(club.id)}
                onToggleFollow={onToggleFollowClub}
                onFilterEvents={onFilterClubEvents}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <div className="section-eyebrow">Campus Spaces</div>
                <h2 className="section-title fs-4">Auditoriums &amp; Labs</h2>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-soft"
                onClick={() => onNavigate('venues')}
              >
                All Venues <ArrowRightIcon width={13} height={13} />
              </button>
            </div>

            <div className="d-flex flex-column gap-2">
              {venues.slice(0, 4).map((venue) => (
                <div className="venue-row d-flex justify-content-between align-items-start gap-3" key={venue.id}>
                  <div>
                    <div className="fw-semibold">{venue.name}</div>
                    <div className="small text-muted-ink">{venue.block}</div>
                    <div className="small text-muted-ink mt-1">{venue.facilities}</div>
                  </div>
                  <div className="text-end flex-shrink-0">
                    <span className="capacity-badge">{venue.capacity} Seats</span>
                    <div className="small text-muted-ink mt-2">
                      {countVenueEvents(events, venue.name)} scheduled
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <div className="section-eyebrow">Chronological Timetable</div>
                <h2 className="section-title fs-4">Upcoming Campus Schedule</h2>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-soft"
                onClick={() => onNavigate('venues')}
              >
                Full Timetable <ArrowRightIcon width={13} height={13} />
              </button>
            </div>

            <div className="d-flex flex-column gap-2">
              {upcoming.map((ev) => (
                <div className="venue-row" key={ev.id}>
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                        <span className="font-mono small text-muted-ink">{formatEventDate(ev.date)}</span>
                        <span className={`chip chip-${ev.category}`} style={{ fontSize: '0.68rem' }}>
                          <span className="chip-dot" aria-hidden="true" />
                          {ev.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="ticket-title-button fw-semibold d-block text-start"
                        onClick={() => onSelectEvent(ev)}
                      >
                        {ev.title}
                      </button>
                      <div className="small text-muted-ink">
                        {ev.venue} • {ev.organizer}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm flex-shrink-0 ${registeredIds.includes(ev.id) ? 'btn-soft' : 'btn-oxford'}`}
                      onClick={() => onToggleRegister(ev.id)}
                    >
                      {registeredIds.includes(ev.id) ? 'Going' : 'RSVP'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container pb-5">
        <div className="venue-row d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <div className="section-eyebrow">Quick Filters</div>
            <h2 className="section-title fs-5 mb-0">Jump into a track</h2>
          </div>
          <div className="d-flex flex-wrap gap-1">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="cp-filter-pill"
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            ))}
            <button
              type="button"
              className="cp-filter-pill d-inline-flex align-items-center gap-1"
              onClick={() => onNavigate('venues')}
            >
              <CalendarIcon width={13} height={13} />
              Timetable
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
