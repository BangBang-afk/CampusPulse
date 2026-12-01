import { formatEventDate, seatsLeftLabel, filledPercent } from '../lib/format';
import { BuildingIcon, InfoIcon, PinIcon } from './icons';

const BAR_TONE = {
  Technical: 'bg-dark',
  Workshop: 'bg-warning',
  Cultural: 'bg-danger',
  Seminar: 'bg-success'
};

export default function EventCard({
  event,
  isRegistered = false,
  onToggleRegister,
  onSelectEvent,
  isPreview = false
}) {
  const percent = filledPercent(event);
  const left = Math.max(0, Number(event.seatsLeft ?? event.totalSeats) || 0);
  const soldOut = left === 0 && !isRegistered;
  const tone = BAR_TONE[event.category] || 'bg-dark';

  return (
    <article className="cp-card h-100 d-flex flex-column p-4">
      <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
        <span className={`chip chip-${event.category || 'Technical'}`}>
          <span className="chip-dot" aria-hidden="true" />
          {event.category || 'Technical'}
        </span>
        <span className="date-chip">{formatEventDate(event.date)}</span>
      </div>

      <h3 className="font-serif fw-bold fs-5 mb-2">
        {onSelectEvent && !isPreview ? (
          <button
            type="button"
            className="ticket-title-button font-serif fw-bold fs-5"
            onClick={() => onSelectEvent(event)}
          >
            {event.title || 'Untitled Campus Event'}
          </button>
        ) : (
          event.title || 'Untitled Campus Event'
        )}
      </h3>

      <p
        className="text-muted-ink small mb-3 flex-grow-1"
        style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
      >
        {event.description || 'Event summary will appear here as you type in the hosting studio.'}
      </p>

      <div className="small text-muted-ink d-flex flex-column gap-1 mb-1">
        <div className="d-flex align-items-center gap-2">
          <BuildingIcon width={14} height={14} />
          <span>
            <span className="text-muted-ink">Hosted by: </span>
            <span className="text-dark fw-medium">{event.organizer || 'Student Club'}</span>
          </span>
        </div>
        <div className="d-flex align-items-center gap-2">
          <PinIcon width={14} height={14} />
          <span className="text-dark fw-medium">{event.venue || 'Main Auditorium'}</span>
        </div>
      </div>

      <div className="ticket-divider" />

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-baseline font-mono mb-1" style={{ fontSize: '0.7rem' }}>
          <span className="text-uppercase text-muted-ink" style={{ letterSpacing: '0.1em' }}>
            Admission Capacity
          </span>
          <span className={left <= 10 ? 'text-danger fw-bold' : 'fw-semibold'}>
            {seatsLeftLabel(event)}
          </span>
        </div>
        <div className="progress" style={{ height: 6 }}>
          <div
            className={`progress-bar ${tone}`}
            role="progressbar"
            style={{ width: `${percent}%` }}
            aria-valuenow={percent}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label={`${percent}% of seats filled`}
          />
        </div>
      </div>

      <div className="d-flex gap-2 mt-auto">
        <button
          type="button"
          disabled={isPreview || soldOut}
          onClick={() => onToggleRegister && onToggleRegister(event.id)}
          className={`btn btn-sm flex-grow-1 ${
            isRegistered ? 'btn-outline-danger fw-semibold' : 'btn-oxford'
          }`}
        >
          {isRegistered ? 'Cancel RSVP' : soldOut ? 'Housefull' : 'Register Now'}
        </button>

        {onSelectEvent && !isPreview && (
          <button
            type="button"
            onClick={() => onSelectEvent(event)}
            className="btn btn-sm btn-soft"
            title="View session brief"
            aria-label={`View session brief for ${event.title}`}
          >
            <InfoIcon width={15} height={15} />
          </button>
        )}
      </div>
    </article>
  );
}
