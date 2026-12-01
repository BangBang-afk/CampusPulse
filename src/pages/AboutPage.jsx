import { useState } from 'react';
import { COURSE_INFO, TEAM } from '../data/initialEvents';
import { CheckIcon, MailIcon, UsersIcon } from '../components/icons';

const FEATURES = [
  {
    title: 'One catalogue, every department',
    body: 'Technical sprints, cultural showcases, seminars, and hands-on labs live in a single searchable directory.'
  },
  {
    title: 'Live seat accounting',
    body: 'Every RSVP decrements inventory instantly, and sold-out sessions close themselves instead of overbooking.'
  },
  {
    title: 'Passes that persist',
    body: 'Booked passes, followed guilds, and published events are stored locally so a refresh never loses your seat.'
  },
  {
    title: 'Built for student organizers',
    body: 'The submission desk validates capacity, venue, and description before anything reaches the public directory.'
  }
];

export default function AboutPage({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Your name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Tell us a little more (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onNotify('Message queued for the Campus Student Desk. We reply within two working days.', 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="container py-5">
      <div className="row g-4 align-items-start">
        <div className="col-lg-7">
          <div className="section-eyebrow">About The Portal</div>
          <h1 className="section-title mb-3">Built by students, for the campus calendar.</h1>
          <p className="text-muted-ink" style={{ lineHeight: 1.8 }}>
            CampusPulse is the unified event and club portal for {COURSE_INFO.school}. It gives students one
            place to discover colloquia and cultural nights, reserve seats with an instant digital pass,
            and follow the guilds they care about. Organizers get a validated submission desk that publishes
            straight into the public directory.
          </p>

          <div className="row g-3 mt-3">
            {FEATURES.map((feature) => (
              <div className="col-sm-6" key={feature.title}>
                <div className="venue-row h-100">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <CheckIcon width={15} height={15} style={{ color: 'var(--accent-teal)' }} />
                    <span className="fw-semibold small">{feature.title}</span>
                  </div>
                  <p className="small text-muted-ink mb-0" style={{ lineHeight: 1.6 }}>
                    {feature.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="panel p-4 mt-4">
            <h2 className="font-serif fw-bold fs-5 mb-3 d-flex align-items-center gap-2">
              <UsersIcon width={17} height={17} /> Team &amp; Course Credits
            </h2>
            <div className="table-responsive">
              <table className="table table-sm align-middle mb-0 small">
                <thead>
                  <tr className="font-mono text-muted-ink">
                    <th scope="col">STUDENT</th>
                    <th scope="col">SRN</th>
                    <th scope="col">CONTRIBUTION</th>
                  </tr>
                </thead>
                <tbody>
                  {TEAM.map((member) => (
                    <tr key={member.srn}>
                      <td className="fw-semibold">{member.name}</td>
                      <td className="font-mono text-muted-ink">{member.srn}</td>
                      <td className="text-muted-ink">{member.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="hairline pt-3 small text-muted-ink">
              {COURSE_INFO.code} {COURSE_INFO.title} · {COURSE_INFO.term} · Faculty Guide:{' '}
              <strong className="text-dark">{COURSE_INFO.guide}</strong>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="panel p-4">
            <h2 className="font-serif fw-bold fs-5 mb-1 d-flex align-items-center gap-2">
              <MailIcon width={17} height={17} /> Contact the Student Desk
            </h2>
            <p className="small text-muted-ink mb-4">
              Questions about a session, venue booking, or club registration? Send a note to the Student
              Affairs &amp; Technical Council.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="field-label" htmlFor="contact-name">
                  Full Name <span className="req">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="Your name"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="field-label" htmlFor="contact-email">
                  Email <span className="req">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="you@rvu.edu.in"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-4">
                <label className="field-label" htmlFor="contact-message">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  placeholder="How can we help?"
                />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>

              <button type="submit" className="btn btn-oxford w-100">
                Send Message
              </button>
            </form>

            <div className="hairline mt-4 pt-3 small text-muted-ink" style={{ lineHeight: 1.7 }}>
              <div className="fw-semibold text-dark">Campus Student Desk</div>
              <div>{COURSE_INFO.school}</div>
              <div>{COURSE_INFO.university}</div>
              <div className="font-mono mt-1" style={{ fontSize: '0.74rem' }}>
                campuspulse@rvu.edu.in
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
