/**
 * Provides a personal knowledge editor
 * with automatic local persistence per task.
 * Connects the required deliverable with the user's
 * solutions, understanding and open questions.
 */

import { useState } from 'react'
import { CloudUpload, Target } from 'lucide-react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { KnowledgeEntry } from '../types/KnowledgeEntry'

import {
    getKnowledgeEntry,
    saveKnowledgeEntry
} from '../services/knowledgeService'

import {
    publishStudyNotes,
    canPublishProgress
} from '../services/githubService'

interface KnowledgeEditorProps {
    taskId: string
    deliverable: string
}

type EditableField =
    | 'understanding'
    | 'examples'
    | 'questions'

function KnowledgeEditor({
    taskId,
    deliverable
}: KnowledgeEditorProps) {

    // Retrieve previously saved notes

    const [state, setState] = useState(() => {

        const emptyEntry: KnowledgeEntry = {
            taskId,
            understanding: '',
            examples: '',
            questions: '',
            updatedAt: ''
        }

        try {
            return {
                entry: getKnowledgeEntry(taskId) ?? emptyEntry,
                error: '',
                loadFailed: false
            }
        } catch {
            return {
                entry: emptyEntry,
                error: 'Unable to load previous notes.',
                loadFailed: true
            }
        }
    })

    const { entry, error, loadFailed } = state

    // Publication state

    const [token, setToken] = useState('')
    const [publishing, setPublishing] = useState(false)
    const [publishedAt, setPublishedAt] = useState('')
    const [message, setMessage] = useState('')
    const [success, setSuccess] = useState(false)

    const hasNotes = Boolean(
        entry.understanding.trim() ||
        entry.examples.trim() ||
        entry.questions.trim()
    )

    const isPublished =
        publishedAt !== '' &&
        publishedAt === entry.updatedAt

    // Update and automatically save notes locally

    function handleChange(
        field: EditableField,
        value: string
    ) {

        if (loadFailed || publishing) return

        setMessage('')
        setSuccess(false)
        setPublishedAt('')

        const updatedEntry = {
            ...entry,
            [field]: value
        }

        try {

            const savedEntry = saveKnowledgeEntry(updatedEntry)

            setState({
                entry: savedEntry,
                error: '',
                loadFailed: false
            })

        } catch {

            setState({
                entry: updatedEntry,
                error: 'Unable to save notes locally.',
                loadFailed: false
            })
        }
    }

    // Publish notes to the private AI Guru repository

    async function handlePublish() {

        if (
            !canPublishProgress() ||
            !token.trim() ||
            publishing ||
            !hasNotes ||
            !entry.updatedAt ||
            loadFailed ||
            error
        ) return

        const confirmed = window.confirm(
            'Save these notes to AI Guru? Existing notes for this task may be updated.'
        )

        if (!confirmed) return

        setPublishing(true)
        setMessage('')
        setSuccess(false)

        try {

            const date = taskId.slice(0, 10)

            await publishStudyNotes(
                date,
                entry,
                token.trim(),
                true
            )

            setPublishedAt(entry.updatedAt)
            setSuccess(true)
            setMessage('Study notes published to AI Guru.')

        } catch (error) {

            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Failed to publish study notes.'
            )

        } finally {

            setPublishing(false)
            setToken('')
        }
    }

    return (
        <section
            id="task-deliverable"
            className="knowledge-editor"
        >

            {/* Editor Header */}

            <div className="knowledge-editor-header">

                <h3>Deliverable & Personal Study Notes</h3>

                <span
                    className={`save-status ${error ? 'error' : ''}`}
                    role="status"
                >
                    {error
                        ? error
                        : publishing
                            ? 'Publishing...'
                            : isPublished
                                ? 'Published to AI Guru'
                                : entry.updatedAt
                                    ? 'Saved locally'
                                    : 'Ready to write'}
                </span>

            </div>

            {/* Required Deliverable */}

            <div className="workspace-deliverable">

                <div className="workspace-label">
                    <Target size={18} />
                    Required Deliverable
                </div>

                <Markdown remarkPlugins={[remarkGfm]}>
                    {deliverable}
                </Markdown>

            </div>

            {/* My Solution & Results */}

            <div className="editor-field">

                <label htmlFor="examples">
                    My Solution & Results
                </label>

                <p className="editor-field-hint">
                    Κατέγραψε τη δική σου λύση, τους υπολογισμούς,
                    τον κώδικα ή τα αποτελέσματα των tests.
                </p>

                <textarea
                    id="examples"
                    value={entry.examples}
                    onChange={event =>
                        handleChange(
                            'examples',
                            event.target.value
                        )
                    }
                    placeholder="Η λύση μου και τα αποτελέσματά μου..."
                    rows={6}
                    disabled={loadFailed || publishing}
                />

            </div>

            {/* My Understanding */}

            <div className="editor-field">

                <label htmlFor="understanding">
                    My Understanding
                </label>

                <p className="editor-field-hint">
                    Εξήγησε με δικά σου λόγια τι κατάλαβες
                    και τι δείχνουν τα αποτελέσματά σου.
                </p>

                <textarea
                    id="understanding"
                    value={entry.understanding}
                    onChange={event =>
                        handleChange(
                            'understanding',
                            event.target.value
                        )
                    }
                    placeholder="Τι κατανόησα από τη μελέτη μου;"
                    rows={6}
                    disabled={loadFailed || publishing}
                />

            </div>

            {/* Open Questions */}

            <div className="editor-field">

                <label htmlFor="questions">
                    Open Questions
                </label>

                <p className="editor-field-hint">
                    Ποια σημεία χρειάζονται διευκρίνιση
                    ή περισσότερη εξάσκηση;
                </p>

                <textarea
                    id="questions"
                    value={entry.questions}
                    onChange={event =>
                        handleChange(
                            'questions',
                            event.target.value
                        )
                    }
                    placeholder="Οι απορίες και οι δυσκολίες μου..."
                    rows={4}
                    disabled={loadFailed || publishing}
                />

            </div>

            {/* Publish to AI Guru */}

            {canPublishProgress() && (

                <div className="knowledge-publish">

                    <label htmlFor="ai-guru-token">
                        GitHub Access Token
                    </label>

                    <input
                        id="ai-guru-token"
                        type="password"
                        placeholder="Enter GitHub token"
                        value={token}
                        autoComplete="off"
                        spellCheck={false}
                        disabled={publishing}
                        onChange={event =>
                            setToken(event.target.value)
                        }
                    />

                    <button
                        type="button"
                        className="submit-feedback-button"
                        onClick={handlePublish}
                        disabled={
                            publishing ||
                            !token.trim() ||
                            !hasNotes ||
                            !entry.updatedAt ||
                            loadFailed ||
                            Boolean(error)
                        }
                    >
                        <CloudUpload size={18} />

                        {publishing
                            ? 'Publishing...'
                            : 'Save to AI Guru'}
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

                </div>

            )}

        </section>
    )
}

export default KnowledgeEditor