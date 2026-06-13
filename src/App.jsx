import { useState, useMemo } from 'react'
import scheduleData from './data/schedule.json'
import DayNav from './components/DayNav'
import Filters from './components/Filters'
import ActivityGrid from './components/ActivityGrid'
import styles from './App.module.css'

const { schedule, meta } = scheduleData

export default function App() {
  const [activeDayIndex, setActiveDayIndex] = useState(0)
  const [selectedType, setSelectedType] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('')

  const activeDay = schedule[activeDayIndex]

  const filteredActivities = useMemo(() => {
    return activeDay.activities.filter((a) => {
      if (selectedType && a.type !== selectedType) return false
      if (selectedLocation && a.location !== selectedLocation) return false
      return true
    })
  }, [activeDay, selectedType, selectedLocation])

  const handleDayChange = (index) => {
    setActiveDayIndex(index)
    setSelectedType('')
    setSelectedLocation('')
  }

  return (
    <div className={styles.app_container}>
      <a href="#main-content" className={styles.skip_link}>Skip to main content</a>

      <DayNav
        days={schedule}
        activeDayIndex={activeDayIndex}
        onDayChange={handleDayChange}
      />

      <main id="main-content">
        <Filters
          activityTypes={meta.activityTypes}
          locations={meta.locations}
          selectedType={selectedType}
          selectedLocation={selectedLocation}
          onTypeChange={setSelectedType}
          onLocationChange={setSelectedLocation}
          count={filteredActivities.length}
          dayLabel={activeDay.displayDate}
        />

        <ActivityGrid activities={filteredActivities} />
      </main>
    </div>
  )
}
