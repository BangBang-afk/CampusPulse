import { COURSE_INFO } from '../data/initialEvents';

const DIRECTORY_LINKS = [
  { id: 'home', label: 'Home Overview' },
  { id: 'events', label: 'Explore Events' },
  { id: 'clubs', label: 'Clubs & Societies' },
  { id: 'venues', label: 'Venues & Schedule' },
  { id: 'registrations', label: 'My Registrations' },
  { id: 'host', label: 'Host Event Studio' }
];

export default function Footer({ onNavigate, onSelectCategory }) {
  const year = new Date().getFullYear();

  return (
    <footer className="cp-footer mt-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="font-serif fs-4 fw-bold text-white mb-2">CampusPulse</div>
            <p className="small mb-3" style={{ maxWidth: '34ch', lineHeight: 1.65 }}>
              The unified University Event &amp; Club Portal for exploring campus colloquia, reserving
              seats, following student guilds, and publishing departmental programs.
            </p>
            <div className="small font-mono" style={{ fontSize: '0.72rem' }}>
              <span className="status-dot" aria-hidden="true" />
              Storage: localStorage Sync Active
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h2 className="footer-heading">Portal Directory</h2>
            <ul className="list-unstyled mb-0">
              {DIRECTORY_LINKS.map((link) => (
                <li key={link.id}>
                  <button type="button" className="footer-link" onClick={() => onNavigate(link.id)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h2 className="footer-heading">Categories</h2>
            <ul className="list-unstyled mb-0">
              {['Technical', 'Workshop', 'Cultural', 'Seminar'].map((category) => (
                <li key={category}>
                  <button type="button" className="footer-link" onClick={() => onSelectCategory(category)}>
                    {category} Events
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-4">
            <h2 className="footer-heading">Campus Student Desk</h2>
            <p className="small mb-1">Student Affairs &amp; Technical Council</p>
            <p className="small mb-1">{COURSE_INFO.school}</p>
            <p className="small mb-3">{COURSE_INFO.university}</p>
            <p className="small mb-0 font-mono" style={{ fontSize: '0.72rem' }}>
              <a className="link-ink text-light" href="mailto:campuspulse@rvu.edu.in" style={{ color: 'rgba(255,255,255,0.72)' }}>
                campuspulse@rvu.edu.in
              </a>
            </p>
            <p className="small mb-0 mt-1 font-mono" style={{ fontSize: '0.72rem' }}>
              Mon–Fri · 9:00 AM to 5:00 PM
            </p>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2 mt-5 pt-3">
          <span>
            © {year} CampusPulse · {COURSE_INFO.code} {COURSE_INFO.title} · {COURSE_INFO.term}
          </span>
          <span className="font-mono" style={{ fontSize: '0.72rem' }}>
            Shubang · Namya · Aryan · Aarush | Guide: {COURSE_INFO.guide}
          </span>
        </div>
      </div>
    </footer>
  );
}
