import EventCard from '../components/EventCard';
import { CATEGORIES } from '../data/initialEvents';
import { RefreshIcon } from '../components/icons';

export default function EventsPage({
  events,
  visibleEvents,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyOpenSeats,
  onToggleOpenSeats,
  sortBy,
  onSortChange,
  registeredIds,
  onToggleRegister,
  onSelectEvent,
  onReset,
  onClearFilters
}) {
  return (
    <section className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-eyebrow">Live Directory</div>
          <h1 className="section-title">Explore University Events</h1>
          <p className="small text-muted-ink mb-0 mt-2">
            {visibleEvents.length} of {events.length} sessions match your filters.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-soft d-inline-flex align-items-center gap-2"
          onClick={onReset}
        >
          <RefreshIcon width={14} height={14} />
          Reset Demo Data
        </button>
      </div>

      <div className="panel p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-lg-5">
            <label className="visually-hidden" htmlFor="event-search">
              Search events
            </label>
            <input
              id="event-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by event title, organizing club, or venue..."
              className="form-control"
            />
          </div>

          <div className="col-lg-4">
            <div className="d-flex flex-wrap gap-1" role="group" aria-label="Filter by category">
              {['All', ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`cp-filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="col-lg-3 d-flex align-items-center justify-content-lg-end gap-2">
            <label className="visually-hidden" htmlFor="event-sort">
              Sort events
            </label>
            <select
              id="event-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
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
                onChange={(e) => onToggleOpenSeats(e.target.checked)}
              />
              <label className="form-check-label small" htmlFor="openSeatsSwitch">
                Open only
              </label>
            </div>
          </div>
        </div>
      </div>

      {visibleEvents.length === 0 ? (
        <div className="panel p-5 text-center">
          <h2 className="font-serif fw-bold fs-5">No matching events found</h2>
          <p className="text-muted-ink small mb-3">
            Try clearing your search query or switching back to all categories.
          </p>
          <button type="button" className="btn btn-sm btn-oxford" onClick={onClearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {visibleEvents.map((ev) => (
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
      )}
    </section>
  );
}
