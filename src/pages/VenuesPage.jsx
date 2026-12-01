import { countVenueEvents, formatEventDate } from '../lib/format';

export default function VenuesPage({ venues, events, registeredIds, onToggleRegister, onSelectEvent }) {
  const ordered = [...events].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="container py-5">
      <div className="mb-4">
        <div className="section-eyebrow">Campus Infrastructure</div>
        <h1 className="section-title">Venues &amp; Master Timetable</h1>
        <p className="small text-muted-ink mb-0 mt-2">
          {venues.length} bookable spaces and the full chronological session schedule.
        </p>
      </div>

      <div className="row g-3 mb-5">
        {venues.map((venue) => (
          <div className="col-md-6 col-lg-4" key={venue.id}>
            <div className="cp-card cp-card-static h-100 p-4">
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 className="font-serif fw-bold fs-5 mb-0">{venue.name}</h2>
                <span className="capacity-badge">{venue.capacity} Seats</span>
              </div>
              <div className="small text-muted-ink mb-2">{venue.block}</div>
              <p className="small text-muted-ink mb-3">{venue.facilities}</p>
              <div className="hairline pt-2 small font-mono text-muted-ink" style={{ fontSize: '0.74rem' }}>
                {countVenueEvents(events, venue.name)} session
                {countVenueEvents(events, venue.name) === 1 ? '' : 's'} scheduled
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="panel p-4">
        <h2 className="font-serif fw-bold fs-4 mb-3">Chronological Event Schedule</h2>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <caption className="visually-hidden">All campus events ordered by date</caption>
            <thead>
              <tr className="font-mono small text-muted-ink">
                <th scope="col">DATE &amp; TIME</th>
                <th scope="col">EVENT</th>
                <th scope="col">CATEGORY</th>
                <th scope="col">VENUE</th>
                <th scope="col">SEATS LEFT</th>
                <th scope="col">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {ordered.map((ev) => {
                const isRegistered = registeredIds.includes(ev.id);
                return (
                  <tr key={ev.id}>
                    <td className="font-mono small">
                      {formatEventDate(ev.date)}
                      <span className="text-muted-ink d-block" style={{ fontSize: '0.72rem' }}>
                        {ev.time}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="ticket-title-button fw-semibold"
                        onClick={() => onSelectEvent(ev)}
                      >
                        {ev.title}
                      </button>
                      <span className="d-block small text-muted-ink">{ev.organizer}</span>
                    </td>
                    <td>
                      <span className={`chip chip-${ev.category}`} style={{ fontSize: '0.68rem' }}>
                        <span className="chip-dot" aria-hidden="true" />
                        {ev.category}
                      </span>
                    </td>
                    <td className="small text-muted-ink">{ev.venue}</td>
                    <td className="font-mono small">
                      {ev.seatsLeft}/{ev.totalSeats}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`btn btn-sm ${isRegistered ? 'btn-soft' : 'btn-oxford'}`}
                        onClick={() => onToggleRegister(ev.id)}
                      >
                        {isRegistered ? 'Going' : 'RSVP'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
