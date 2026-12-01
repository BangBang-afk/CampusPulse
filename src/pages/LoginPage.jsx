import { useState } from 'react';
import { Crest } from '../components/icons';

const DEMO_USER = {
  name: 'Shubang Srivatsa',
  srn: 'RVUN26CSE152',
  email: 'shubang.srivatsa@rvu.edu.in',
  program: 'B.Tech CSE · Semester I'
};

export default function LoginPage({ onSignIn, onNavigate, currentUser }) {
  const [form, setForm] = useState({ name: '', srn: '', email: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[A-Za-z0-9]{6,20}$/.test(form.srn.trim())) {
      next.srn = 'Enter a valid SRN (6–20 letters or digits), e.g. RVUN26CSE152.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid campus email address.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSignIn({
      name: form.name.trim(),
      srn: form.srn.trim().toUpperCase(),
      email: form.email.trim(),
      program: 'B.Tech CSE · Semester I'
    });
  };

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-5">
          <div className="auth-card p-4 p-md-5">
            <div className="d-flex align-items-center gap-2 mb-4">
              <Crest size={40} />
              <div>
                <div className="font-serif fw-bold fs-5 lh-1">CampusPulse</div>
                <div className="font-mono text-muted-ink" style={{ fontSize: '0.62rem', letterSpacing: '0.18em' }}>
                  STUDENT ACCESS
                </div>
              </div>
            </div>

            <h1 className="font-serif fw-bold fs-3 mb-1">
              {currentUser ? 'Switch student profile' : 'Sign in to your passbook'}
            </h1>
            <p className="small text-muted-ink mb-4">
              This is a local demo sign-in. No password is sent anywhere — your profile is stored in this
              browser so passes and followed guilds stay with you.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="field-label" htmlFor="login-name">
                  Full Name <span className="req">*</span>
                </label>
                <input
                  id="login-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="e.g., Shubang Srivatsa"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="field-label" htmlFor="login-srn">
                  SRN <span className="req">*</span>
                </label>
                <input
                  id="login-srn"
                  name="srn"
                  type="text"
                  value={form.srn}
                  onChange={handleChange}
                  className={`form-control ${errors.srn ? 'is-invalid' : ''}`}
                  placeholder="RVUN26CSE152"
                  style={{ textTransform: 'uppercase' }}
                />
                {errors.srn && <div className="invalid-feedback">{errors.srn}</div>}
              </div>

              <div className="mb-4">
                <label className="field-label" htmlFor="login-email">
                  Campus Email <span className="req">*</span>
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="you@rvu.edu.in"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <button type="submit" className="btn btn-oxford w-100 mb-2">
                Sign In
              </button>
              <button
                type="button"
                className="btn btn-soft w-100"
                onClick={() => {
                  setForm({ name: DEMO_USER.name, srn: DEMO_USER.srn, email: DEMO_USER.email });
                  setErrors({});
                }}
              >
                Fill Demo Student Details
              </button>
            </form>

            <div className="hairline mt-4 pt-3 small text-muted-ink d-flex justify-content-between flex-wrap gap-2">
              <button type="button" className="btn btn-link p-0 small link-ink" onClick={() => onNavigate('events')}>
                Continue browsing events
              </button>
              {currentUser && (
                <span>
                  Signed in as <strong className="text-dark">{currentUser.name}</strong>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
