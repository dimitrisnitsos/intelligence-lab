/**
 * Defines the data model for the Intelligence Lab daily roadmap.
 * Specifies the structure of daily schedules, individual tasks,
 * and their associated repositories.
 * 
 * φάκελο types/  εκεί συγκεντρώνουμε τους ορισμούς
 * των τύπων δεδομένων (Data Types) της εφαρμογής
 * 
 * 
 */



export type Repository =
    | 'ai-guru'
    | 'agent-core'
    | 'intelligence-lab'

export interface DailyTask {
    id: string
    title: string
    category: string
    description: string
    duration: number
    repository: Repository
    deliverable: string
}

export interface DailySchedule {
    date: string
    objective: string
    tasks: DailyTask[]
}