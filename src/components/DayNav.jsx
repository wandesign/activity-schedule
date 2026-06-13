import { useState, useEffect, useRef } from 'react'
import styles from './DayNav.module.css'

export default function DayNav({ days, activeDayIndex, onDayChange }) {
  const [offset, setOffset] = useState(0)
  const [visibleCount, setVisibleCount] = useState(7)
  const [itemWidth, setItemWidth] = useState(0)
  const viewportRef = useRef(null)

  // Responsive visible count
  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 640px)')
    const mqSmall = window.matchMedia('(max-width: 400px)')
    const update = () => {
      if (mqSmall.matches) setVisibleCount(2)
      else if (mqMobile.matches) setVisibleCount(3)
      else setVisibleCount(7)
    }
    update()
    mqMobile.addEventListener('change', update)
    mqSmall.addEventListener('change', update)
    return () => {
      mqMobile.removeEventListener('change', update)
      mqSmall.removeEventListener('change', update)
    }
  }, [])

  // Measure item width from viewport
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const measure = () => setItemWidth(el.offsetWidth / visibleCount)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [visibleCount])

  // Keep active day in view when it changes externally
  useEffect(() => {
    setOffset(prev => {
      if (activeDayIndex < prev) return activeDayIndex
      if (activeDayIndex >= prev + visibleCount) return activeDayIndex - visibleCount + 1
      return prev
    })
  }, [activeDayIndex, visibleCount])

  const maxOffset = Math.max(0, days.length - visibleCount)

  const handlePrev = () => {
    const newOffset = Math.max(0, offset - 1)
    setOffset(newOffset)
    if (activeDayIndex >= newOffset + visibleCount) {
      onDayChange(newOffset + visibleCount - 1)
    }
  }

  const handleNext = () => {
    const newOffset = Math.min(maxOffset, offset + 1)
    setOffset(newOffset)
    if (activeDayIndex < newOffset) {
      onDayChange(newOffset)
    }
  }

  const translateX = itemWidth ? -(offset * itemWidth) : 0

  return (
    <nav className={styles.nav_container} aria-label="Day navigation">
      <button
        className={styles.arrow_button}
        onClick={handlePrev}
        disabled={offset === 0}
        aria-label="Previous day"
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M17.7469 12.0375L8.34375 21.8812C7.78125 22.425 7.5 23.1656 7.5 23.9812C7.5 24.7969 7.78125 25.5281 8.34375 26.0813L17.7469 35.9625C18.8625 37.1344 20.6812 37.1344 21.7969 35.9625C22.9125 34.7906 22.9125 32.8969 21.7969 31.725L17.2781 27H37.6219C39.2156 27 40.5 25.6594 40.5 24C40.5 22.3406 39.2156 21 37.6313 21H17.2875L21.8063 16.275C22.9219 15.1031 22.9219 13.2094 21.8063 12.0375C20.6813 10.8656 18.8719 10.8656 17.7469 12.0375Z" fill="currentColor"/>
        </svg>
      </button>

      <div className={styles.days_viewport} ref={viewportRef}>
        <div
          className={styles.days_strip}
          style={{ transform: `translateX(${translateX}px)` }}
        >
          {days.map((day, i) => (
            <button
              key={day.date}
              className={`${styles.day_button} ${i === activeDayIndex ? styles.day_button_active : ''}`}
              onClick={() => onDayChange(i)}
              aria-current={i === activeDayIndex ? 'true' : undefined}
              style={{ width: itemWidth ? `${itemWidth}px` : `calc(100% / ${visibleCount})` }}
            >
              <span className={styles.day_name}>{day.dayOfWeek}</span>
              <span className={styles.day_date}>{day.displayDate}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        className={styles.arrow_button}
        onClick={handleNext}
        disabled={offset >= maxOffset}
        aria-label="Next day"
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transform: 'scaleX(-1)'}} aria-hidden="true">
          <path d="M17.7469 12.0375L8.34375 21.8812C7.78125 22.425 7.5 23.1656 7.5 23.9812C7.5 24.7969 7.78125 25.5281 8.34375 26.0813L17.7469 35.9625C18.8625 37.1344 20.6812 37.1344 21.7969 35.9625C22.9125 34.7906 22.9125 32.8969 21.7969 31.725L17.2781 27H37.6219C39.2156 27 40.5 25.6594 40.5 24C40.5 22.3406 39.2156 21 37.6313 21H17.2875L21.8063 16.275C22.9219 15.1031 22.9219 13.2094 21.8063 12.0375C20.6813 10.8656 18.8719 10.8656 17.7469 12.0375Z" fill="currentColor"/>
        </svg>
      </button>
    </nav>
  )
}
