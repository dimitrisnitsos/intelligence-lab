/**
 * Handles communication with the GitHub REST API.
 * Publishes daily learning progress as JSON files.
 */

import type { TaskStatus } from '../types/DailyProgress'

const OWNER = 'dimitrisnitsos'
const REPOSITORY = 'intelligence-lab'
const BRANCH = 'main'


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
        tasks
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