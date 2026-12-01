import { useState } from 'react';
import { CATEGORIES, CLUBS_DATA, VENUES_DATA } from '../data/initialEvents';
import EventCard from './EventCard';

const INITIAL_FORM = {
  title: '',
  category: 'Technical',
  date: '2026-12-28',
  time: '10:00 AM',
  venue: '',
  totalSeats: '80',
  organizer: '',
  description: ''
};

const SAMPLE_FORM = {
  title: 'Systems Design Clinic: Scaling to First 10K Users',
  category: 'Workshop',
  date: '2027-01-05',
  time: '02:00 PM',
  venue: 'Turing Innovation Auditorium',
  totalSeats: '90',
  organizer: 'ACM Computing Club',
  description:
    'A guided clinic on capacity planning, caching layers, and database indexing, with live profiling of a student-built web application.'
};

export default function CreateEventForm({ onCreateEvent, onCancel }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const fillSample = () => {
    setFormData(SAMPLE_FORM);
    setErrors({});
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = 'Event title is required.';
    if (!formData.date) nextErrors.date = 'Please select a valid event date.';
    if (!formData.venue.trim()) nextErrors.venue = 'Campus venue is required.';
    if (!formData.organizer.trim()) nextErrors.organizer = 'Organizing club or department is required.';
    if (formData.description.trim().length < 15) {
      nextErrors.description = 'Provide a description of at least 15 characters.';
    }
    const seatsNum = Number(formData.totalSeats);
    if (!Number.isInteger(seatsNum) || seatsNum < 1 || seatsNum > 2000) {
      nextErrors.totalSeats = 'Seat capacity must be a whole number between 1 and 2000.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const capacity = Number(formData.totalSeats);
    onCreateEvent({
      id: `evt-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category,
      date: formData.date,
      time: formData.time.trim() || '10:00 AM',
      venue: formData.venue.trim(),
      organizer: formData.organizer.trim(),
      totalSeats: capacity,
      seatsLeft: capacity,
      featured: false,
      description: formData.description.trim()
    });
    setFormData(INITIAL_FORM);
  };

  const previewEvent = {
    ...formData,
    totalSeats: Number(formData.totalSeats) || 80,
    seatsLeft: Number(formData.totalSeats) || 80
  };

  return (
    <div className="row g-4 align-items-start">
      <div className="col-lg-7">
        <div className="panel p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
            <div>
              <div className="section-eyebrow">Organizer Submission Desk</div>
              <h2 className="font-serif fw-bold fs-3 mt-1 mb-0">Event Details &amp; Seating Allocation</h2>
            </div>
            <button type="button" className="btn btn-sm btn-soft flex-shrink-0" onClick={fillSample}>
              Fill Sample
            </button>
          </div>

          <div className="hairline mb-4" />

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="field-label" htmlFor="event-title">
                Event Title <span className="req">*</span>
              </label>
              <input
                id="event-title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Annual Robotics & Embedded Systems Symposium"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="field-label" htmlFor="event-category">
                  Category <span className="req">*</span>
                </label>
                <select
                  id="event-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="form-select"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="field-label" htmlFor="event-date">
                  Event Date <span className="req">*</span>
                </label>
                <input
                  id="event-date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date && <div className="invalid-feedback">{errors.date}</div>}
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-8">
                <label className="field-label" htmlFor="event-organizer">
                  Organizing Club / Department <span className="req">*</span>
                </label>
                <input
                  id="event-organizer"
                  type="text"
                  name="organizer"
                  list="campusClubsList"
                  value={formData.organizer}
                  onChange={handleChange}
                  placeholder="Select or type club name..."
                  className={`form-control ${errors.organizer ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.organizer)}
                />
                <datalist id="campusClubsList">
                  {CLUBS_DATA.map((club) => (
                    <option key={club.id} value={club.name} />
                  ))}
                </datalist>
                {errors.organizer && <div className="invalid-feedback">{errors.organizer}</div>}
              </div>

              <div className="col-md-4">
                <label className="field-label" htmlFor="event-seats">
                  Total Seats <span className="req">*</span>
                </label>
                <input
                  id="event-seats"
                  type="number"
                  name="totalSeats"
                  min="1"
                  value={formData.totalSeats}
                  onChange={handleChange}
                  className={`form-control ${errors.totalSeats ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.totalSeats)}
                />
                {errors.totalSeats && <div className="invalid-feedback">{errors.totalSeats}</div>}
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-8">
                <label className="field-label" htmlFor="event-venue">
                  Campus Venue <span className="req">*</span>
                </label>
                <input
                  id="event-venue"
                  type="text"
                  name="venue"
                  list="campusVenuesList"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Select or enter auditorium / lab name..."
                  className={`form-control ${errors.venue ? 'is-invalid' : ''}`}
                  aria-invalid={Boolean(errors.venue)}
                />
                <datalist id="campusVenuesList">
                  {VENUES_DATA.map((venue) => (
                    <option key={venue.id} value={venue.name} />
                  ))}
                </datalist>
                {errors.venue && <div className="invalid-feedback">{errors.venue}</div>}
              </div>

              <div className="col-md-4">
                <label className="field-label" htmlFor="event-time">
                  Start Time
                </label>
                <input
                  id="event-time"
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  placeholder="10:00 AM"
                  className="form-control"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="field-label" htmlFor="event-description">
                Description <span className="req">*</span>
              </label>
              <textarea
                id="event-description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Outline the session agenda, target audience, or prerequisites..."
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(errors.description)}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-oxford px-4">
                Publish Event
              </button>
              <button type="button" onClick={onCancel} className="btn btn-soft">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="sticky-preview">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="section-eyebrow">Live Card Preview</span>
            <span className="font-mono text-muted-ink" style={{ fontSize: '0.68rem', letterSpacing: '0.12em' }}>
              Ticket Spec
            </span>
          </div>
          <EventCard event={previewEvent} isPreview />
          <p className="small text-muted-ink mt-3 mb-0" style={{ lineHeight: 1.6 }}>
            Publishing appends this card to the <strong>Explore Events</strong> directory and persists it
            in localStorage.
          </p>
        </div>
      </div>
    </div>
  );
}
