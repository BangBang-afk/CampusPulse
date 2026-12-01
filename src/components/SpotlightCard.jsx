import { formatEventDate, seatsLeftLabel, filledPercent } from '../lib/format';
import { BuildingIcon, PinIcon } from './icons';

export default function SpotlightCard({ event, isRegistered, onToggleRegister, onViewBrief }) {
  if (!event) return null;

  const total = Math.max(1, Number(event.totalSeats) || 1);
  const left = Math.max(0, Number(event.seatsLeft ?? total));
  const percent = filledPercent(event);
  const soldOut = left === 0 && !isRegistered;

  return (
    <section className="spotlight" aria-labelledby="spotlight-title">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-8 d-flex flex-column">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="chip chip-flag">
              <span aria-hidden="true">★</span> Flagship Spotlight
            </span>
            <span className={`chip chip-${event.category}`}>
              <span className="chip-dot" aria-hidden="true" />
              {event.category}
            </span>
            <span className="date-chip">{formatEventDate(event.date)}</span>
          </div>

          <h2 id="spotlight-title" className="font-serif fw-bold mb-2" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)', lineHeight: 1.12 }}>
            {event.title}
          </h2>

          <p className="text-muted-ink mb-3" style={{ maxWidth: '62ch', lineHeight: 1.7 }}>
            {event.description}
          </p>

          <div className="d-flex flex-wrap gap-4 small text-muted-ink mt-auto pt-2">
            <span className="d-flex align-items-center gap-2">
              <BuildingIcon width={15} height={15} />
              <span>
                <span className="text-muted-ink">Hosted by: </span>
                <span className="text-dark fw-semibold">{event.organizer}</span>
              </span>
            </span>
            <span className="d-flex align-items-center gap-2">
              <PinIcon width={15} height={15} />
              <span className="text-dark fw-semibold">{event.venue}</span>
            </span>
            <span className="font-mono" style={{ fontSize: '0.78rem' }}>
              {event.time}
            </span>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="spotlight-seat-panel d-flex flex-column">
            <div className="d-flex justify-content-between align-items-baseline mb-2">
              <span className="section-eyebrow" style={{ color: 'var(--ink-muted)' }}>
                Seat Availability
              </span>
              <span className="font-mono fw-semibold" style={{ fontSize: '0.82rem' }}>
                {left} / {total}
              </span>
            </div>

            <div className="progress mb-3" style={{ height: 8 }}>
              <div
                className={`progress-bar ${left <= 10 ? 'bg-danger' : 'bg-dark'}`}
                role="progressbar"
                style={{ width: `${percent}%` }}
                aria-valuenow={percent}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label={`${percent}% of seats filled`}
              />
            </div>

            <p className="small text-muted-ink mb-3">{seatsLeftLabel(event)}</p>

            <div className="d-grid gap-2 mt-auto">
              <button
                type="button"
                disabled={soldOut}
                onClick={() => onToggleRegister(event.id)}
                className={`btn btn-sm ${isRegistered ? 'btn-outline-danger fw-semibold' : 'btn-oxford'}`}
              >
                {isRegistered ? 'Cancel RSVP' : soldOut ? 'Housefull' : 'Register Now'}
              </button>
              <button type="button" className="btn btn-sm btn-outline-ink" onClick={() => onViewBrief(event)}>
                View Session Brief
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
