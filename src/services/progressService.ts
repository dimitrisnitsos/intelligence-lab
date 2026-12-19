/**
 * Manages daily task progress using browser localStorage.
 * Provides functions for saving and retrieving task statuses.
 */

import type { TaskStatus } from '../types/DailyProgress'

type TaskStatuses = Partial<Record<string, TaskStatus>>

const STORAGE_PREFIX = 'intelligence-lab-progress'

function getStorageKey(date: string): string {
    return `${STORAGE_PREFIX}:${date}`
}

export function getProgress(date: string): TaskStatuses {
    const storedProgress = localStorage.getItem(
        getStorageKey(date)
    )

    if (!storedProgress) {
        return {}
    }

    try {
        const parsed: unknown = JSON.parse(storedProgress)

        if (
            !parsed ||
            typeof parsed !== 'object' ||
            Array.isArray(parsed)
        ) {
            return {}
        }

        const progress: TaskStatuses = {}

        for (const [taskId, status] of Object.entries(parsed)) {
            if (
                status === 'pending' ||
                status === 'partial' ||
                status === 'completed'
            ) {
                progress[taskId] = status
            }
        }

        return progress

    } catch (error) {
        console.error('Failed to read progress:', error)
        return {}
    }
}

export function saveProgress(
    date: string,
    progress: TaskStatuses
): void {
    localStorage.setItem(
        getStorageKey(date),
        JSON.stringify(progress)
    )
}