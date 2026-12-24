/**
 * Displays the full description of a roadmap task
 * inside an accessible popup dialog.
 */

import { useEffect, useRef, useId } from 'react'

import { X, Clock } from 'lucide-react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { DailyTask } from '../types/DailySchedule'

interface TaskDetailsModalProps {
    task: DailyTask
    onClose: () => void
}

function TaskDetailsModal({
    task,
    onClose
}: TaskDetailsModalProps) {

    const dialogRef = useRef<HTMLDialogElement>(null)

    const titleId = useId()

    // Open the modal

    useEffect(() => {

        const dialog = dialogRef.current

        if (!dialog) return

        if (!dialog.open) {
            dialog.showModal()
        }

        return () => {
            if (dialog.open) {
                dialog.close()
            }
        }

    }, [])

    return (
        <dialog
            ref={dialogRef}
            className="task-details-modal"
            aria-labelledby={titleId}
            onCancel={event => {
                event.preventDefault()
                onClose()
            }}
            onClick={event => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >

            <div className="task-modal-container">

                {/* Modal Header */}

                <header className="task-modal-header">

                    <div className="task-modal-heading">

                        <div className="task-modal-metadata">

                            <span className="task-category">
                                {task.category}
                            </span>

                            <span className="task-duration">
                                <Clock size={16} />
                                {task.duration} min
                            </span>

                        </div>

                        <h2 id={titleId}>
                            {task.title}
                        </h2>

                    </div>

                    <button
                        type="button"
                        className="task-modal-close"
                        aria-label="Close task details"
                        onClick={onClose}
                    >
                        <X size={22} />
                    </button>

                </header>

                {/* Full Task Description */}

                <div className="task-modal-content">

                    <Markdown remarkPlugins={[remarkGfm]}>
                        {task.description}
                    </Markdown>

                </div>

                {/* Modal Footer */}

                <footer className="task-modal-footer">

                    <button
                        type="button"
                        className="task-modal-close-button"
                        onClick={onClose}
                    >
                        Close
                    </button>

                </footer>

            </div>

        </dialog>
    )
}

export default TaskDetailsModal