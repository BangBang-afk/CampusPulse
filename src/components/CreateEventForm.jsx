import React, { useState } from 'react';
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

export default function CreateEventForm({ onCreateEvent, onCancel }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = 'Event title is required.';
    if (!formData.date) nextErrors.date = 'Please select a valid event date.';
    if (!formData.venue.trim()) nextErrors.venue = 'Venue location is required.';
    if (!formData.organizer.trim()) nextErrors.organizer = 'Organizing club or department is required.';
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      nextErrors.description = 'Provide a description of at least 15 characters.';
    }
    const seatsNum = Number(formData.totalSeats);
    if (!Number.isInteger(seatsNum) || seatsNum < 1 || seatsNum > 2000) {
      nextErrors.totalSeats = 'Seat capacity must be an integer between 1 and 2000.';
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
        <div className="cp-card p-4 p-md-5">
          <div className="mb-4">
            <span className="font-mono small text-uppercase text-warning fw-semibold">
              Organizer Studio
            </span>
            <h2 className="font-serif fw-bold mt-1 mb-1">Host a Campus Event</h2>
            <p className="text-muted small mb-0">
              Publish a new workshop, hackathon, seminar, or cultural showcase to the university catalog.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label fw-semibold small">Event Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Cloud Native & Kubernetes Hands-On Lab"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label fw-semibold small">Category *</label>
                <select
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

              <div className="col-md-4">
                <label className="form-label fw-semibold small">Event Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                />
                {errors.date && <div className="invalid-feedback">{errors.date}</div>}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold small">Total Seats *</label>
                <input
                  type="number"
                  name="totalSeats"
                  min="1"
                  value={formData.totalSeats}
                  onChange={handleChange}
                  className={`form-control ${errors.totalSeats ? 'is-invalid' : ''}`}
                />
                {errors.totalSeats && <div className="invalid-feedback">{errors.totalSeats}</div>}
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold small">Venue *</label>
                <input
                  type="text"
                  name="venue"
                  list="campusVenuesList"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Select or type campus venue"
                  className={`form-control ${errors.venue ? 'is-invalid' : ''}`}
                />
                <datalist id="campusVenuesList">
                  {VENUES_DATA.map((v) => (
                    <option key={v.id} value={v.name} />
                  ))}
                </datalist>
                {errors.venue && <div className="invalid-feedback">{errors.venue}</div>}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold small">Organizing Club / Dept *</label>
                <input
                  type="text"
                  name="organizer"
                  list="campusClubsList"
                  value={formData.organizer}
                  onChange={handleChange}
                  placeholder="e.g., ACM Student Chapter"
                  className={`form-control ${errors.organizer ? 'is-invalid' : ''}`}
                />
                <datalist id="campusClubsList">
                  {CLUBS_DATA.map((c) => (
                    <option key={c.id} value={c.name} />
                  ))}
                </datalist>
                {errors.organizer && <div className="invalid-feedback">{errors.organizer}</div>}
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small">Event Description *</label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe prerequisites, speakers, and learning outcomes..."
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-oxford px-4">
                Publish Event
              </button>
              <button type="button" onClick={onCancel} className="btn btn-outline-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="sticky-top" style={{ top: '84px' }}>
          <div className="font-mono small text-uppercase text-muted mb-2">
            Live Ticket Card Preview
          </div>
          <EventCard event={previewEvent} isPreview />
        </div>
      </div>
    </div>
  );
}
