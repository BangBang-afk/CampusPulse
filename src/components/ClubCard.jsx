import { ArrowRightIcon, CheckIcon, UsersIcon } from './icons';

export default function ClubCard({ club, isFollowing, onToggleFollow, onFilterEvents }) {
  return (
    <article className="cp-card h-100 d-flex flex-column p-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className={`chip chip-${club.domain}`}>
          <span className="chip-dot" aria-hidden="true" />
          {club.domain}
        </span>
        <span className="font-mono small text-muted-ink d-inline-flex align-items-center gap-1" style={{ fontSize: '0.74rem' }}>
          <UsersIcon width={13} height={13} />
          {club.members} members
        </span>
      </div>

      <h3 className="font-serif fw-bold fs-5 mb-2">{club.name}</h3>
      <p className="small text-muted-ink mb-3 flex-grow-1" style={{ lineHeight: 1.6 }}>
        {club.tagline}
      </p>

      <div className="small text-muted-ink mb-3 d-flex flex-column gap-1">
        <div>
          <span className="fw-semibold text-dark">Faculty Advisor:</span> {club.advisor}
        </div>
        <div>
          <span className="fw-semibold text-dark">Student Lead:</span> {club.lead}
        </div>
        <div className="font-mono" style={{ fontSize: '0.74rem' }}>
          {club.room}
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          type="button"
          onClick={() => onToggleFollow(club.id, club.name)}
          className={`btn btn-sm ${isFollowing ? 'btn-oxford' : 'btn-soft'}`}
          aria-pressed={isFollowing}
        >
          {isFollowing ? (
            <span className="d-inline-flex align-items-center gap-1">
              <CheckIcon width={14} height={14} /> Following
            </span>
          ) : (
            '+ Follow Club'
          )}
        </button>
        <button
          type="button"
          onClick={() => onFilterEvents(club.name)}
          className="btn btn-sm btn-soft d-inline-flex align-items-center gap-1"
        >
          Events
          <ArrowRightIcon width={13} height={13} />
        </button>
      </div>
    </article>
  );
}
