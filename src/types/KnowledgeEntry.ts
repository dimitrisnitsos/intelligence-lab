/**
 * Represents a personal knowledge entry
 * associated with a daily roadmap task.
 */

export interface KnowledgeEntry {
    taskId: string
    understanding: string
    examples: string
    questions: string
    updatedAt: string
}