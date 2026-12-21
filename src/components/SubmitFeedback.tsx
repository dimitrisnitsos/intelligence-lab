/**
 * Provides the interface for publishing
 * daily learning progress to GitHub.
 */

import { useState } from 'react'
import { Send } from 'lucide-react'

import {
    publishProgress,
    publishStudyNotes,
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

        if (!token.trim() || sending) return

        setSending(true)
        setMessage('')
        setSuccess(false)

        try {

            // Retrieve current study notes

            const feedback = tasks.map(task => ({
                taskId: task.taskId,
                status: task.status,
                studyNotes: getKnowledgeEntry(task.taskId)
            }))

            const publishedTasks: {
                taskId: string
                status: TaskStatus
                knowledgeRef: string | null
            }[] = []

            // Publish personal study notes to AI Guru

            for (const task of feedback) {

                let knowledgeRef: string | null = null

                if (
                    task.studyNotes &&
                    (
                        task.studyNotes.understanding.trim() ||
                        task.studyNotes.examples.trim() ||
                        task.studyNotes.questions.trim()
                    )
                ) {

                    setMessage(
                        `Publishing study notes: ${task.taskId}`
                    )

                    knowledgeRef = await publishStudyNotes(
                        date,
                        task.studyNotes,
                        token.trim()
                    )
                }

                publishedTasks.push({
                    taskId: task.taskId,
                    status: task.status,
                    knowledgeRef
                })
            }

            // Publish daily progress to Intelligence Lab

            setMessage('Publishing daily progress...')

            await publishProgress(
                date,
                publishedTasks,
                token.trim()
            )

            setSuccess(true)

            setMessage('Feedback published successfully!')

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Failed to publish feedback.'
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