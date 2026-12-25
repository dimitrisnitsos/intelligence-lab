/**
 * Provides the interface for publishing
 * daily learning progress to GitHub.
 */

import { useState } from 'react'
import { Send } from 'lucide-react'

import {
    publishProgress,
    publishStudyNotes,
    getPublishedStudyNotesRef,
    canPublishProgress
} from '../services/githubService'

import { getKnowledgeEntry } from '../services/knowledgeService'
import type { TaskStatus } from '../types/DailyProgress'

interface SubmitFeedbackProps {
    date: string

    tasks: {
        taskId: string
        status: TaskStatus
    }[]
}

function SubmitFeedback({
    date,
    tasks
}: SubmitFeedbackProps) {

    const [token, setToken] = useState('')
    const [sending, setSending] = useState(false)
    const [message, setMessage] = useState('')
    const [success, setSuccess] = useState(false)
    async function handleSubmit() {

        if (
            !canPublishProgress() ||
            !token.trim() ||
            sending
        ) return

        setSending(true)
        setMessage('')
        setSuccess(false)

        try {

            // Retrieve current local study notes

            const feedback = tasks.map(task => ({
                taskId: task.taskId,
                status: task.status,
                studyNotes: getKnowledgeEntry(task.taskId)
            }))

            // Request confirmation before publication

            const confirmed = window.confirm(
                'Publish daily feedback for ' + date +
                '?\n\n' +
                feedback.map(
                    task => `${task.taskId}: ${task.status}`
                ).join('\n') +
                '\n\nExisting daily progress may be updated. ' +
                'Newer remote study notes will not be overwritten.'
            )

            if (!confirmed) return

            const publishedTasks: {
                taskId: string
                status: TaskStatus
                knowledgeRef: string | null
            }[] = []

            // Process each task independently

            for (const task of feedback) {

                let knowledgeRef: string | null = null

                const notes = task.studyNotes

                const hasNotes = Boolean(
                    notes &&
                    (
                        notes.understanding.trim() ||
                        notes.examples.trim() ||
                        notes.questions.trim()
                    )
                )

                if (notes && hasNotes) {

                    if (notes.taskId !== task.taskId) {
                        throw new Error('Study notes task mismatch.')
                    }

                    setMessage(
                        `Synchronizing study notes: ${task.taskId}`
                    )

                    // Create or safely update notes

                    knowledgeRef = await publishStudyNotes(
                        date,
                        notes,
                        token.trim(),
                        true
                    )

                } else {

                    // Preserve previously published notes

                    setMessage(
                        `Checking published notes: ${task.taskId}`
                    )

                    knowledgeRef =
                        await getPublishedStudyNotesRef(
                            date,
                            task.taskId,
                            token.trim()
                        )
                }

                publishedTasks.push({
                    taskId: task.taskId,
                    status: task.status,
                    knowledgeRef
                })
            }

            // Publish daily progress

            setMessage('Publishing daily progress...')

            await publishProgress(
                date,
                publishedTasks,
                token.trim()
            )

            setSuccess(true)

            setMessage('Feedback published successfully!')

        } catch (error) {

            setSuccess(false)

            const details = error instanceof Error
                ? error.message
                : 'Failed to publish feedback.'

            setMessage(
                `${details} Some study notes may already ` +
                'have been published. Check and retry.'
            )

        } finally {

            setSending(false)
            setToken('')
        }
    }




    // Temporary feature available  on localhost and vercel deployment

    if (!canPublishProgress()) {
        return null
    }

    return (
        <section className="submit-feedback">

            <h3>Daily Feedback</h3>

            <p>
                Publish daily progress and personal study notes
                to their corresponding GitHub repositories.
            </p>

            <label htmlFor="github-token">
                GitHub Access Token
            </label>

            <input
                id="github-token"
                type="password"
                placeholder="Enter GitHub token"
                value={token}
                autoComplete="off"
                spellCheck={false}
                disabled={sending}
                onChange={event => setToken(event.target.value)}
            />

            <button
                type="button"
                className="submit-feedback-button"
                onClick={handleSubmit}
                disabled={sending || !token.trim()}
            >
                <Send size={18} />

                {sending
                    ? 'Publishing...'
                    : 'Submit Daily Feedback'}
            </button>

            {message && (
                <p
                    role="status"
                    className={
                        success
                            ? 'feedback-success'
                            : 'feedback-error'
                    }
                >
                    {message}
                </p>
            )}

        </section>
    )
}

export default SubmitFeedback