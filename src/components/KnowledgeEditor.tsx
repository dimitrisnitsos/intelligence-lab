/**
 * Provides a personal knowledge editor
 * with automatic local persistence per task.
 */

import { useState } from 'react'

import type { KnowledgeEntry } from '../types/KnowledgeEntry'

import {
    getKnowledgeEntry,
    saveKnowledgeEntry
} from '../services/knowledgeService'

interface KnowledgeEditorProps {
    taskId: string
}

type EditableField =
    | 'understanding'
    | 'examples'
    | 'questions'

function KnowledgeEditor({ taskId }: KnowledgeEditorProps) {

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

    // Update and automatically save notes

    function handleChange(
        field: EditableField,
        value: string
    ) {

        if (loadFailed) return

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

    return (
        <section className="knowledge-editor">

            <div className="knowledge-editor-header">

                <h3>Personal Study Notes</h3>

                <span
                    className={`save-status ${error ? 'error' : ''}`}
                    role="status"
                >
                    {error
                        ? error
                        : entry.updatedAt
                            ? 'Saved locally'
                            : 'Ready to write'}
                </span>

            </div>

            <div className="editor-field">

                <label htmlFor="understanding">
                    My Understanding
                </label>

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
                    disabled={loadFailed}
                />

            </div>

            <div className="editor-field">

                <label htmlFor="examples">
                    Examples & Experiments
                </label>

                <textarea
                    id="examples"
                    value={entry.examples}
                    onChange={event =>
                        handleChange(
                            'examples',
                            event.target.value
                        )
                    }
                    placeholder="Τα δικά μου παραδείγματα..."
                    rows={6}
                    disabled={loadFailed}
                />

            </div>

            <div className="editor-field">

                <label htmlFor="questions">
                    Open Questions
                </label>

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
                    disabled={loadFailed}
                />

            </div>

        </section>
    )
}

export default KnowledgeEditor