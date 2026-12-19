/**
 * Displays an individual task from the daily roadmap.
 * Receives task data and renders its category, title,
 * duration, description, deliverable and repository.
 */

import type { DailyTask } from '../types/DailySchedule'
import { Clock, GitBranch  } from 'lucide-react'

interface TaskCardProps {
    task: DailyTask
}

function TaskCard({ task }: TaskCardProps) {
    return (
        <article className="task-card">

            <div className="task-header">
                <span className="task-category">
                    {task.category}
                </span>

                <span className="task-duration">
                    <Clock size={16} />
                    {task.duration} min
                </span>
            </div>

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <div className="task-deliverable">
                <strong>Deliverable</strong>
                <p>{task.deliverable}</p>
            </div>

            <div className="task-repository">
                <GitBranch size={16} />
                <span>{task.repository}</span>
            </div>

        </article>
    )
}

export default TaskCard