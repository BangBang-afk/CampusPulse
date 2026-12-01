import { CLUBS_DATA } from '../data/initialEvents';
import { formatEventDate, seatsLeftLabel } from '../lib/format';
import { ArrowRightIcon, CheckIcon, LogoutIcon } from '../components/icons';

export default function DashboardPage({
  user,
  events,
  registeredEvents,
  followedClubIds,
  notifications,
  onNavigate,
  onToggleRegister,
  onToggleFollowClub,
  onLogout
}) {
  const upcomingRegistered = [...registeredEvents].sort((a, b) => a.date.localeCompare(b.date));
  const follows = CLUBS_DATA.filter((club) => followedClubIds.includes(club.id));
  const recommendations = events
    .filter((ev) => !registeredEvents.some((reg) => reg.id === ev.id) && ev.seatsLeft > 0)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <section className="container py-5">
      <div className="panel p-4 p-md-5 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-3">
            <span className="avatar" style={{ width: 56, height: 56, fontSize: '1.35rem' }} aria-hidden="true">
              {user.name.trim().charAt(0).toUpperCase()}
            </span>
            <div>
              <div className="section-eyebrow">Student Dashboard</div>
              <h1 className="font-serif fw-bold fs-3 mb-1">{user.name}</h1>
              <div className="small text-muted-ink font-mono" style={{ fontSize: '0.78rem' }}>
                {user.srn} · {user.email}
              </div>
            </div>
          </div>

          <div className="d-flex gap-2">
            <button type="button" className="btn btn-sm btn-soft" onClick={() => onNavigate('passbook')}>
              View Passbook
            </button>
            <button
              type="button"
              className="btn btn-sm btn-soft d-inline-flex align-items-center gap-2"
              onClick={onLogout}
            >
              <LogoutIcon width={14} height={14} /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="metric">
            <div className="metric-value">{registeredEvents.length}</div>
            <div className="small text-muted-ink">Active passes</div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="metric">
            <div className="metric-value">{followedClubIds.length}</div>
            <div className="small text-muted-ink">Guilds followed</div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="metric">
            <div className="metric-value">{upcomingRegistered.length}</div>
            <div className="small text-muted-ink">Upcoming sessions</div>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="metric">
            <div className="metric-value">{unread}</div>
            <div className="small text-muted-ink">Unread notices</div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="panel p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="font-serif fw-bold fs-5 mb-0">Your upcoming passes</h2>
              <button
                type="button"
                className="btn btn-sm btn-link p-0 small link-ink d-inline-flex align-items-center gap-1"
                onClick={() => onNavigate('registrations')}
              >
                All passes <ArrowRightIcon width={12} height={12} />
              </button>
            </div>

            {upcomingRegistered.length === 0 ? (
              <p className="small text-muted-ink mb-0">
                No passes yet. Reserve a seat from the event directory to generate your first digital pass.
              </p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {upcomingRegistered.map((ev) => (
                  <div className="venue-row" key={ev.id}>
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <div>
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                          <span className="font-mono small text-muted-ink">{formatEventDate(ev.date)}</span>
                          <span className={`chip chip-${ev.category}`} style={{ fontSize: '0.66rem' }}>
                            <span className="chip-dot" aria-hidden="true" />
                            {ev.category}
                          </span>
                        </div>
                        <div className="fw-semibold">{ev.title}</div>
                        <div className="small text-muted-ink">
                          {ev.venue} • {ev.time}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-soft flex-shrink-0"
                        onClick={() => onToggleRegister(ev.id)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="font-serif fw-bold fs-5 mb-0">Recommended for you</h2>
              <button
                type="button"
                className="btn btn-sm btn-link p-0 small link-ink"
                onClick={() => onNavigate('events')}
              >
                Browse all
              </button>
            </div>

            <div className="d-flex flex-column gap-2">
              {recommendations.map((ev) => (
                <div className="venue-row d-flex justify-content-between align-items-center gap-3" key={ev.id}>
                  <div>
                    <div className="fw-semibold small">{ev.title}</div>
                    <div className="small text-muted-ink">
                      {formatEventDate(ev.date)} • {seatsLeftLabel(ev)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-oxford flex-shrink-0"
                    onClick={() => onToggleRegister(ev.id)}
                  >
                    Register
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="panel p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="font-serif fw-bold fs-5 mb-0">Guilds you follow</h2>
              <span className="font-mono small text-muted-ink">{follows.length}</span>
            </div>

            {follows.length === 0 ? (
              <p className="small text-muted-ink mb-0">
                You are not following any guild yet. Visit the club directory to subscribe to updates.
              </p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {follows.map((club) => (
                  <div className="d-flex justify-content-between align-items-center gap-2" key={club.id}>
                    <div>
                      <div className="small fw-semibold">{club.name}</div>
                      <div className="small text-muted-ink">{club.lead}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-soft"
                      onClick={() => onToggleFollowClub(club.id, club.name)}
                    >
                      Unfollow
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel p-4">
            <h2 className="font-serif fw-bold fs-5 mb-3">Campus notices</h2>
            <div className="d-flex flex-column gap-3">
              {notifications.slice(0, 3).map((item) => (
                <div key={item.id} className={`notif-item notif-tone-${item.tone} rounded-3 border-0 ${item.read ? '' : 'unread'}`}>
                  <div className="chip chip-flag mb-1" style={{ fontSize: '0.6rem' }}>
                    {item.tag}
                  </div>
                  <div className="small fw-semibold">{item.title}</div>
                  <div className="small text-muted-ink">{item.body}</div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-oxford w-100 mt-3 d-inline-flex align-items-center justify-content-center gap-2"
              onClick={() => onNavigate('host')}
            >
              Publish your own event <CheckIcon width={14} height={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
