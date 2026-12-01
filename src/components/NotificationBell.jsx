import { useEffect, useRef, useState } from 'react';
import { BellIcon } from './icons';

const TONE_LABEL = {
  warning: 'Action needed',
  info: 'Update',
  success: 'Confirmed'
};

export default function NotificationBell({ notifications, unreadCount, onMarkAllRead, onMarkRead }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="position-relative" ref={wrapRef}>
      <button
        type="button"
        className="bell-button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={
          unreadCount > 0
            ? `Campus announcements, ${unreadCount} unread`
            : 'Campus announcements, none unread'
        }
      >
        <BellIcon width={17} height={17} />
        {unreadCount > 0 && <span className="bell-badge">{unreadCount}</span>}
      </button>

      {open && (
        <div className="bell-panel" role="dialog" aria-label="Campus announcements">
          <div className="d-flex justify-content-between align-items-center px-3 py-2">
            <div>
              <div className="font-mono small text-uppercase text-muted-ink" style={{ letterSpacing: '0.14em' }}>
                Campus Wire
              </div>
              <div className="fw-semibold small">
                {unreadCount > 0 ? `${unreadCount} unread notice${unreadCount === 1 ? '' : 's'}` : 'All caught up'}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-link text-decoration-none small p-0 link-ink"
              onClick={onMarkAllRead}
              disabled={unreadCount === 0}
            >
              Mark all read
            </button>
          </div>

          <div style={{ maxHeight: 320, overflowY: 'auto' }}>
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`notif-item notif-tone-${item.tone || 'info'} ${item.read ? '' : 'unread'} w-100 text-start border-0`}
                onClick={() => onMarkRead(item.id)}
              >
                <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                  <span className="chip chip-flag" style={{ fontSize: '0.6rem', padding: '0.1rem 0.5rem' }}>
                    {item.tag}
                  </span>
                  <span className="font-mono text-muted-ink" style={{ fontSize: '0.66rem' }}>
                    {TONE_LABEL[item.tone] || 'Update'}
                  </span>
                </div>
                <div className="small fw-semibold mb-1">{item.title}</div>
                <div className="small text-muted-ink" style={{ lineHeight: 1.45 }}>
                  {item.body}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
