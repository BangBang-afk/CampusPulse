import { formatEventDate } from '../lib/format';
import { ArrowRightIcon, CheckIcon } from '../components/icons';

export default function PassbookPage({ registeredEvents, onToggleRegister, onNavigate, user }) {
  return (
    <section className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-eyebrow">Student Passbook</div>
          <h1 className="section-title">My Registrations ({registeredEvents.length})</h1>
          <p className="small text-muted-ink mb-0 mt-2">
            {user ? `Signed in as ${user.name} · ${user.srn}` : 'Passes are stored on this device.'}
          </p>
        </div>
        <div className="d-flex gap-2">
          {!user && (
            <button type="button" className="btn btn-sm btn-soft" onClick={() => onNavigate('login')}>
              Sign In for Dashboard
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-oxford d-inline-flex align-items-center gap-2"
            onClick={() => onNavigate('events')}
          >
            Discover More Events
            <ArrowRightIcon width={14} height={14} />
          </button>
        </div>
      </div>

      {registeredEvents.length === 0 ? (
        <div className="panel p-5 text-center">
          <h2 className="font-serif fw-bold fs-5">No active passes yet</h2>
          <p className="text-muted-ink small mb-3">
            Reserve your seat on any campus event to generate a digital admission pass.
          </p>
          <button type="button" onClick={() => onNavigate('events')} className="btn btn-sm btn-oxford">
            Explore Events
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {registeredEvents.map((ev, idx) => (
            <div className="col-md-6" key={ev.id}>
              <div className="cp-card cp-card-static h-100 p-4 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="chip chip-flag">Pass #CP-2026-{101 + idx}</span>
                  <span className={`chip chip-${ev.category}`}>
                    <span className="chip-dot" aria-hidden="true" />
                    {ev.category}
                  </span>
                </div>

                <h2 className="font-serif fw-bold fs-5 mb-2">{ev.title}</h2>
                <p className="small text-muted-ink mb-0">
                  {formatEventDate(ev.date)} • {ev.time || '10:00 AM'} • {ev.venue}
                </p>

                <div className="ticket-divider" />

                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <span className="font-mono small fw-semibold" style={{ color: 'var(--accent-teal)' }}>
                    <CheckIcon width={13} height={13} /> CONFIRMED ENTRY
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleRegister(ev.id)}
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
  );
}
