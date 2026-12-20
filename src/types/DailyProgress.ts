/**
 * Defines the data model for daily learning progress.
 * Records task completion, study notes, actual study time,
 * understanding level and daily feedback.
 */

import type { KnowledgeEntry } from './KnowledgeEntry'

export type TaskStatus =
    | 'pending'
    | 'partial'
    | 'completed'

export type UnderstandingLevel = 1 | 2 | 3 | 4 | 5

export interface TaskFeedbackRecord {
    taskId: string
    status: TaskStatus
    studyNotes?: KnowledgeEntry | null
}

export interface TaskProgress extends TaskFeedbackRecord {
    actualDuration: number
    understanding: UnderstandingLevel | null
    notes: string
}

export interface DailyProgress {
    date: string
    tasks: TaskProgress[]
    feedback: string
}