/**
 * Provides access to daily educational material.
 * Retrieves learning material by date and taskId.
 *
 * Architectural role: Data Access Layer
 */

import type {
    DailyLearningMaterial,
    TaskLearningMaterial
} from '../types/LearningMaterial'

const materialModules = import.meta.glob<DailyLearningMaterial>(
    '../data/roadmap/learning-material/*.json',
    {
        eager: true,
        import: 'default'
    }
)

export function getDailyLearningMaterial(
    date: string
): DailyLearningMaterial | undefined {

    return Object.values(materialModules).find(
        material => material.date === date
    )
}

export function getTaskLearningMaterial(
    taskId: string
): TaskLearningMaterial | undefined {

    const date = taskId.slice(0, 10)

    const material = getDailyLearningMaterial(date)

    return material?.tasks.find(
        task => task.taskId === taskId
    )
}