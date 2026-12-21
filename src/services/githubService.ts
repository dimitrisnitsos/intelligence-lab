/**
 * Handles communication with the GitHub REST API.
 * Publishes daily learning progress as JSON files.
 */

import type { TaskStatus } from '../types/DailyProgress'

import type { KnowledgeEntry } from '../types/KnowledgeEntry'

const OWNER = 'dimitrisnitsos'
const REPOSITORY = 'intelligence-lab'
const BRANCH = 'main'
const AI_GURU_REPOSITORY = 'ai-guru'


export function canPublishProgress(): boolean {

    const isLocal =
        import.meta.env.DEV &&
        window.location.hostname === 'localhost'

    const isProduction =
        window.location.origin ===
        'https://intelligence-lab-flax.vercel.app'

    return isLocal || isProduction
}


export async function publishProgress(
    date: string,
    tasks: {
        taskId: string
        status: TaskStatus
        knowledgeRef: string | null
    }[],
    token: string
): Promise<void> {

    // Allow this temporary implementation locally and vercel

    if (!canPublishProgress()) {
        throw new Error('Unauthorized application origin.')
    }

    // Validate date format

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error('Invalid date format.')
    }

    // Create progress data

    const progress = {
        date,
        tasks: tasks.map(task => ({
            taskId: task.taskId,
            status: task.status,
            knowledgeRef: task.knowledgeRef
        }))
    }

    const json = JSON.stringify(progress, null, 2)

    // Convert JSON to Base64

    const bytes = new TextEncoder().encode(json)

    const content = btoa(
        Array.from(bytes, byte =>
            String.fromCharCode(byte)
        ).join('')
    )

    // Define destination path

    const path = `src/data/roadmap/progress/${date}.json`

    const url =
        `https://api.github.com/repos/${OWNER}/${REPOSITORY}/contents/${path}`

    // Send request to GitHub

    const response = await fetch(url, {
        method: 'PUT',

        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            message: `content: record daily progress ${date}`,
            content: content,
            branch: BRANCH
        })
    })

    // Check whether publication succeeded

    if (!response.ok) {
        throw new Error(
            `GitHub request failed: ${response.status}`
        )
    }
}


export async function publishStudyNotes(
    date: string,
    entry: KnowledgeEntry,
    token: string,
    allowUpdate: boolean = false
): Promise<string> {

    if (!canPublishProgress()) {
        throw new Error('Unauthorized application origin.')
    }

    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !entry.taskId.startsWith(`${date}-`) ||
        !/^\d{4}-\d{2}-\d{2}-\d{3}$/.test(entry.taskId)
    ) {
        throw new Error('Invalid date or task ID.')
    }

    const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
    }

    const repositoryUrl =
        `https://api.github.com/repos/${OWNER}/${AI_GURU_REPOSITORY}`

    // Verify that the destination repository is private

    const repositoryResponse = await fetch(repositoryUrl, {
        headers,
        cache: 'no-store'
    })

    if (!repositoryResponse.ok) {
        throw new Error('Cannot access AI Guru repository.')
    }

    const repository = await repositoryResponse.json()

    if (repository.private !== true) {
        throw new Error('AI Guru repository must be private.')
    }

    // Prepare study notes

    const notes = {
        taskId: entry.taskId,
        understanding: entry.understanding,
        examples: entry.examples,
        questions: entry.questions,
        updatedAt: entry.updatedAt
    }

    const json = JSON.stringify(notes, null, 2)

    const bytes = new TextEncoder().encode(json)

    const content = btoa(
        Array.from(bytes, byte =>
            String.fromCharCode(byte)
        ).join('')
    )

    const path = `study-notes/${date}/${entry.taskId}.json`

    const url = `${repositoryUrl}/contents/${path}`

    // Read existing notes from GitHub

       // Read existing notes from GitHub

    async function readExistingFile(): Promise<{
        content: string
        sha: string
    } | null> {

        const response = await fetch(`${url}?ref=${BRANCH}`, {
            headers,
            cache: 'no-store'
        })

        if (response.status === 404) {
            return null
        }

        if (!response.ok) {
            throw new Error(
                `Cannot read study notes: ${response.status}`
            )
        }

        const file = await response.json()

        if (
            file.encoding !== 'base64' ||
            typeof file.content !== 'string' ||
            typeof file.sha !== 'string'
        ) {
            throw new Error('Invalid study notes file.')
        }

        return {
            content: file.content.replace(/\s/g, ''),
            sha: file.sha
        }
    }

    const existingFile = await readExistingFile()

    // Avoid unnecessary commits

    if (existingFile?.content === content) {
        return path
    }

    if (existingFile) {

        if (!allowUpdate) {
            throw new Error(
                'Save your updated notes in AI Guru first.'
            )
        }

        // Protect against older local notes

        const previousNotes = JSON.parse(
            new TextDecoder().decode(
                Uint8Array.from(
                    atob(existingFile.content),
                    character => character.charCodeAt(0)
                )
            )
        )

        const previousTime = Date.parse(previousNotes.updatedAt)
        const currentTime = Date.parse(entry.updatedAt)

        if (
            previousNotes.taskId !== entry.taskId ||
            !Number.isFinite(previousTime) ||
            !Number.isFinite(currentTime) ||
            currentTime <= previousTime
        ) {
            throw new Error(
                'Cannot replace newer or invalid remote notes.'
            )
        }
    }

    // Create or update study notes

    const response = await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
            message: `content: ${
                existingFile ? 'update' : 'record'
            } study notes ${entry.taskId}`,
            content,
            branch: BRANCH,
            ...(existingFile
                ? { sha: existingFile.sha }
                : {})
        })
    })

    if (!response.ok) {
        throw new Error(
            `Study notes publication failed: ${response.status}`
        )
    }

    // Verify publication

    const savedFile = await readExistingFile()

    if (savedFile?.content !== content) {
        throw new Error('Study notes verification failed.')
    }

    return path
}