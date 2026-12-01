import CreateEventForm from '../components/CreateEventForm';

export default function HostPage({ onCreateEvent, onNavigate }) {
  return (
    <section className="container py-4">
      <nav className="breadcrumb-trail mb-2" aria-label="Breadcrumb">
        <button type="button" onClick={() => onNavigate('home')}>
          Home
        </button>
        <span aria-hidden="true"> / </span>
        <span>Host Event Studio</span>
      </nav>

      <div className="mb-4">
        <h1 className="font-serif fw-bold mb-1" style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)' }}>
          Host Event Studio
        </h1>
        <p className="text-muted-ink mb-0">
          Publish a new university event, workshop, or seminar with instant card preview and live seat
          tracking.
        </p>
      </div>

      <div className="hairline mb-4" />

      <CreateEventForm onCreateEvent={onCreateEvent} onCancel={() => onNavigate('events')} />
    </section>
  );
}
