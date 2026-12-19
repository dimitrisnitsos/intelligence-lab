/**
 * Provides interactive controls for recording
 * an individual task's completion status.
 */

import { Circle, Clock, CircleCheck } from 'lucide-react'
import type { TaskStatus } from '../types/DailyProgress'

interface TaskFeedbackProps {
    status: TaskStatus
    onStatusChange: (status: TaskStatus) => void
}

const options = [
    { value: 'pending', label: 'Pending', Icon: Circle },
    { value: 'partial', label: 'Partial', Icon: Clock },
    { value: 'completed', label: 'Completed', Icon: CircleCheck }
] as const

function TaskFeedback({
    status,
    onStatusChange
}: TaskFeedbackProps) {

    return (
        <div className="task-feedback"
             role="group"
             aria-label="Task status">

            {options.map(({ value, label, Icon }) => (
                <button
                    key={value}
                    type="button"
                    data-status={value}
                    aria-pressed={status === value}
                    className={status === value ? 'active' : ''}
                    onClick={() => onStatusChange(value)}
                >
                    <Icon size={16} />
                    <span>{label}</span>
                </button>
            ))}

        </div>
    )
}

export default TaskFeedback