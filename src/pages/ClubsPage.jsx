import ClubCard from '../components/ClubCard';
import { CLUBS_DATA, CLUB_DOMAINS } from '../data/initialEvents';

export default function ClubsPage({
  clubs,
  domainFilter,
  onDomainChange,
  followedClubIds,
  onToggleFollowClub,
  onFilterClubEvents
}) {
  return (
    <section className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div className="section-eyebrow">Student Chapters</div>
          <h1 className="section-title">Clubs &amp; Academic Societies</h1>
          <p className="small text-muted-ink mb-0 mt-2">
            {CLUBS_DATA.length} registered guilds across technical, workshop, cultural, and seminar tracks.
          </p>
        </div>
        <div className="d-flex gap-1 flex-wrap" role="group" aria-label="Filter clubs by domain">
          {CLUB_DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => onDomainChange(domain)}
              className={`cp-filter-pill ${domainFilter === domain ? 'active' : ''}`}
              aria-pressed={domainFilter === domain}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {clubs.map((club) => (
          <div className="col-md-6" key={club.id}>
            <ClubCard
              club={club}
              isFollowing={followedClubIds.includes(club.id)}
              onToggleFollow={onToggleFollowClub}
              onFilterEvents={onFilterClubEvents}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
