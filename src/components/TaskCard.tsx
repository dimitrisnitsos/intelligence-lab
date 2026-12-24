/**
 * Displays an individual task from the daily roadmap.
 * Provides a concise overview and opens the complete
 * description in a modal when necessary.
 */

import { useState } from 'react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { DailyTask } from '../types/DailySchedule'
import type { TaskStatus } from '../types/DailyProgress'

import TaskFeedback from './TaskFeedback'
import TaskDetailsModal from './TaskDetailsModal'

import {
    getTaskLearningMaterial
} from '../services/learningMaterialService'

import {
    Clock,
    GitBranch,
    BookOpen,
    ArrowRight,
    FileText,
    ArrowUpRight
} from 'lucide-react'

interface TaskCardProps {
    task: DailyTask
    status: TaskStatus
    onStatusChange: (status: TaskStatus) => void
    onOpenWorkspace: (task: DailyTask) => void
}

const DESCRIPTION_LIMIT = 400

function TaskCard({
    task,
    status,
    onStatusChange,
    onOpenWorkspace
}: TaskCardProps) {

    // Modal state

    const [showDetails, setShowDetails] = useState(false)

    // Determine whether the full description is needed

    const description = task.description.trim()

    const isLongDescription =
        description.length > DESCRIPTION_LIMIT ||
        description.split('\n').length > 6

    // Retrieve the learning objective for longer descriptions

    const material = isLongDescription
        ? getTaskLearningMaterial(task.id)
        : undefined

    const overview = isLongDescription
        ? material?.studyGuide.objective.trim() ||
          description.split(/\r?\n\s*\r?\n/)[0]
        : description

    return (
        <article className="task-card">

            {/* Task Metadata */}

            <div className="task-header">

                <span className="task-category">
                    {task.category}
                </span>

                <span className="task-duration">
                    <Clock size={16} />
                    {task.duration} min
                </span>

            </div>

            {/* Task Title */}

            <h3>{task.title}</h3>

            {/* Task Overview */}

            <div className="task-overview">

                <h4>Task Overview</h4>

                <div
                    className={
                        `task-overview-content ${
                            isLongDescription ? 'is-preview' : ''
                        }`
                    }
                >

                    <Markdown remarkPlugins={[remarkGfm]}>
                        {overview}
                    </Markdown>

                </div>

                {isLongDescription && (

                    <button
                        type="button"
                        className="task-read-more"
                        aria-haspopup="dialog"
                        onClick={() => setShowDetails(true)}
                    >
                        <FileText size={16} />

                        Read full description

                        <ArrowUpRight size={14} />
                    </button>

                )}

            </div>

            {/* Deliverable */}

            <div className="task-deliverable">

                <strong>Deliverable</strong>

                <Markdown remarkPlugins={[remarkGfm]}>
                    {task.deliverable}
                </Markdown>

            </div>

            {/* Repository */}

            <div className="task-repository">

                <GitBranch size={16} />
                <span>{task.repository}</span>

            </div>

            {/* Open Workspace */}

            {task.repository === 'ai-guru' && (

                <button
                    type="button"
                    className="workspace-button"
                    onClick={() => onOpenWorkspace(task)}
                >
                    <BookOpen size={18} />
                    Open Workspace
                    <ArrowRight size={16} />
                </button>

            )}

            {/* Task Status */}

            <TaskFeedback
                status={status}
                onStatusChange={onStatusChange}
            />

            {/* Task Details Modal */}

            {showDetails && (

                <TaskDetailsModal
                    task={task}
                    onClose={() => setShowDetails(false)}
                />

            )}

        </article>
    )
}

export default TaskCard
