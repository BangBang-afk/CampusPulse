import React from 'react';

export default function EventCard({
  event,
  isRegistered,
  onToggleRegister,
  onDelete,
  onSelectEvent,
  isPreview = false
}) {
  const totalSeats = Math.max(1, Number(event.totalSeats) || 1);
  const seatsLeft = Math.max(0, Number(event.seatsLeft ?? totalSeats));
  const filledCount = Math.max(0, totalSeats - seatsLeft);
  const fillPercent = Math.min(100, Math.round((filledCount / totalSeats) * 100));
  const isSoldOut = seatsLeft === 0 && !isRegistered;

  return (
    <div className="cp-card h-100 d-flex flex-column p-4">
      <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
        <span className={`badge rounded-pill px-3 py-1 fw-semibold badge-cat-${event.category || 'Technical'}`}>
          {event.category || 'Technical'}
        </span>
        <span className="font-mono small text-muted">
          {event.date || '2026-12-30'} {event.time ? `• ${event.time}` : ''}
        </span>
      </div>

      <h5 className="font-serif fw-bold mb-2">
        {onSelectEvent && !isPreview ? (
          <button
            type="button"
            className="btn btn-link p-0 text-start text-decoration-none text-dark font-serif fw-bold fs-5"
            onClick={() => onSelectEvent(event)}
          >
            {event.title || 'Untitled Campus Event'}
          </button>
        ) : (
          event.title || 'Untitled Campus Event'
        )}
      </h5>

      <p className="text-muted small mb-3 flex-grow-1">
        {event.description || 'Event summary will appear here as you type in the hosting studio.'}
      </p>

      <div className="small text-secondary d-flex flex-column gap-1">
        <div>
          <strong className="text-dark">Venue:</strong> {event.venue || 'Main Auditorium'}
        </div>
        <div>
          <strong className="text-dark">Organizer:</strong> {event.organizer || 'Student Club'}
        </div>
      </div>

      <div className="ticket-divider" />

      <div className="mb-3">
        <div className="d-flex justify-content-between font-mono small mb-1">
          <span className={seatsLeft <= 10 ? 'text-danger fw-semibold' : 'text-muted'}>
            {seatsLeft} of {totalSeats} seats available
          </span>
          <span className="text-muted">{fillPercent}% full</span>
        </div>
        <div className="progress" style={{ height: '6px', backgroundColor: '#efece4' }}>
          <div
            className={`progress-bar ${seatsLeft <= 10 ? 'bg-danger' : 'bg-dark'}`}
            role="progressbar"
            style={{ width: `${fillPercent}%` }}
            aria-valuenow={fillPercent}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>

      <div className="d-flex gap-2 mt-auto">
        <button
          type="button"
          disabled={isPreview || isSoldOut}
          onClick={() => onToggleRegister && onToggleRegister(event.id)}
          className={`btn btn-sm flex-grow-1 ${
            isRegistered ? 'btn-outline-danger fw-semibold' : 'btn-oxford'
          }`}
        >
          {isRegistered ? 'Cancel RSVP' : isSoldOut ? 'Housefull' : 'Register Now'}
        </button>

        {onSelectEvent && !isPreview && (
          <button
            type="button"
            onClick={() => onSelectEvent(event)}
            className="btn btn-sm btn-outline-secondary"
            title="Inspect event details"
          >
            Details
          </button>
        )}

        {onDelete && !isPreview && (
          <button
            type="button"
            onClick={() => onDelete(event.id)}
            className="btn btn-sm btn-outline-secondary"
            title="Remove event"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
