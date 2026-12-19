/**
 * Provides access to daily roadmap schedules.
 * Loads JSON schedule files, sorts them by date,
 * and retrieves schedules for specific dates.
 * 
 * 
 * Αρχιτεκτονικός ρόλος: Data Access Layer — επίπεδο πρόσβασης στα δεδομένα.
 */



import type { DailySchedule } from '../types/DailySchedule'

const scheduleModules = import.meta.glob<DailySchedule>(
    '../data/roadmap/schedules/*.json',
    {
        eager: true,
        import: 'default'
    }
)

export function getSchedules(): DailySchedule[] {
    return Object.values(scheduleModules).sort(
        (a, b) => b.date.localeCompare(a.date)
    )
}

export function getScheduleByDate(date: string): DailySchedule | undefined {
    return getSchedules().find(
        schedule => schedule.date === date
    )
}