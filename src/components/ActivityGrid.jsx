import ActivityCard from './ActivityCard'
import styles from './ActivityGrid.module.css'

export default function ActivityGrid({ activities }) {
  if (activities.length === 0) {
    return (
      <div className={styles.empty_state}>
        <p>No activities match your filters.</p>
      </div>
    )
  }

  return (
    <div className={styles.activity_grid}>
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  )
}
