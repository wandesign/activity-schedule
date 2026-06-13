import styles from './ActivityCard.module.css'

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function SpacesBadge({ spaces, status }) {
  if (status === 'fully_booked') {
    return <span className={`${styles.status_badge} ${styles.badge_fully_booked}`}>Fully booked</span>
  }
  return (
    <span className={`${styles.status_badge} ${styles.badge_available}`}>
      {spaces} {spaces === 1 ? 'space' : 'spaces'}
    </span>
  )
}

export default function ActivityCard({ activity }) {
  const { startTime, endTime, name, location, type, spaces, status, link } = activity
  const isFullyBooked = status === 'fully_booked'
  const ariaLabel = `${name}${isFullyBooked ? ' (fully booked)' : ''}, opens in new tab`

  const cardContent = (
      <article className={styles.card_container}>
        <div className={styles.card_header}>
          <div className={styles.time_range}>
            <ClockIcon />
            <span>{startTime} - {endTime}</span>
          </div>
          <SpacesBadge spaces={spaces} status={status} />
        </div>

        <span className={`${styles.activity_name} ${status === 'fully_booked' ? styles.activity_name_disabled : ''}`}>
          {name}
        </span>

        <dl className={styles.details_list}>
          <div className={styles.detail_row}>
            <dt className={styles.detail_label}>Location</dt>
            <dd className={styles.detail_value}>{location}</dd>
          </div>
          <div className={styles.detail_row}>
            <dt className={styles.detail_label}>Type</dt>
            <dd className={styles.detail_value}>{type}</dd>
          </div>
        </dl>
      </article>
  )

  if (isFullyBooked) {
    return <div className={styles.card_link}>{cardContent}</div>
    /*-swap with above if want to link to page return <a href={link} className={styles.card_link} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>{cardContent}</a>*/
  }

  return (
    <a
      href={link}
      className={styles.card_link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {cardContent}
    </a>
  )
}
