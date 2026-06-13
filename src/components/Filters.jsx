import styles from './Filters.module.css'

export default function Filters({
  activityTypes,
  locations,
  selectedType,
  selectedLocation,
  onTypeChange,
  onLocationChange,
  count,
  dayLabel,
}) {
  return (
    <div className={styles.filters_container}>
      <p className={styles.activity_count} aria-live="polite" aria-atomic="true">
        <strong>{count} activities</strong> showing for {dayLabel}
      </p>

      <div className={styles.dropdown_group}>
        <select
          className={styles.filter_select}
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          aria-label="Filter by activity type"
        >
          <option value="">Select an activity type</option>
          {activityTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select
          className={styles.filter_select}
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          aria-label="Filter by location"
        >
          <option value="">Select a location</option>
          {locations.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
