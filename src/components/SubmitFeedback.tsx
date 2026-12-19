/**
 * Provides the interface for publishing
 * daily learning progress to GitHub.
 */

import { useState } from 'react'
import { Send } from 'lucide-react'

import { publishProgress } from '../services/githubService'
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

            await publishProgress(date, tasks, token.trim())

            setSuccess(true)
            setMessage('Progress published successfully!')

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Failed to publish progress.'
            )

        } finally {

            setSending(false)
            setToken('')
        }
    }

    // Temporary feature available only on localhost

    if (
        !import.meta.env.DEV ||
        window.location.hostname !== 'localhost'
    ) {
        return null
    }

    return (
        <section className="submit-feedback">

            <h3>Daily Feedback</h3>

            <p>
                Publish task statuses to the public GitHub repository.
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