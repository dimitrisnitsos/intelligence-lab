/**
 * Defines the data model for daily learning progress.
 * Records task completion, actual study time,
 * understanding level and daily feedback.
 */

export type TaskStatus =
    | 'pending'
    | 'partial'
    | 'completed'

export type UnderstandingLevel = 1 | 2 | 3 | 4 | 5

export interface TaskProgress {
    taskId: string
    status: TaskStatus
    actualDuration: number
    understanding: UnderstandingLevel | null
    notes: string
}

export interface DailyProgress {
    date: string
    tasks: TaskProgress[]
    feedback: string
}