/**
 * Manages the local persistence of personal
 * knowledge entries associated with roadmap tasks.
 */

import type { KnowledgeEntry } from '../types/KnowledgeEntry'

const STORAGE_PREFIX = 'ai-guru:knowledge:'

// Generate a unique storage key for each task

function getStorageKey(taskId: string): string {
    return `${STORAGE_PREFIX}${taskId}`
}

// Retrieve an existing knowledge entry

export function getKnowledgeEntry(
    taskId: string
): KnowledgeEntry | null {

    const storedEntry = localStorage.getItem(
        getStorageKey(taskId)
    )

    if (storedEntry === null) {
        return null
    }

    const entry = JSON.parse(storedEntry) as Partial<KnowledgeEntry> | null

    if (
        !entry ||
        entry.taskId !== taskId ||
        typeof entry.understanding !== 'string' ||
        typeof entry.examples !== 'string' ||
        typeof entry.questions !== 'string' ||
        typeof entry.updatedAt !== 'string'
    ) {
        throw new Error('Invalid knowledge entry')
    }

    return {
        taskId,
        understanding: entry.understanding,
        examples: entry.examples,
        questions: entry.questions,
        updatedAt: entry.updatedAt
    }
}

// Save a knowledge entry

export function saveKnowledgeEntry(
    entry: Omit<KnowledgeEntry, 'updatedAt'>
): KnowledgeEntry {

    const updatedEntry: KnowledgeEntry = {
        ...entry,
        updatedAt: new Date().toISOString()
    }

    localStorage.setItem(
        getStorageKey(entry.taskId),
        JSON.stringify(updatedEntry)
    )

    return updatedEntry
}