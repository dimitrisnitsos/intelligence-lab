/**
 * Displays the daily learning and development roadmap.
 * Retrieves the latest schedule, renders individual tasks,
 * manages task statuses, calculates daily progress
 * and persists progress using browser localStorage.
 */

import { useState } from 'react'

import TaskCard from '../components/TaskCard'
import { getSchedules } from '../services/roadmapService'
import type { TaskStatus } from '../types/DailyProgress'

import SubmitFeedback from '../components/SubmitFeedback'
import type { DailyTask } from '../types/DailySchedule'

import type { TaskFeedbackRecord } from '../types/DailyProgress'

import { getKnowledgeEntry } from '../services/knowledgeService'


import {
    getProgress,
    saveProgress
} from '../services/progressService'


interface RoadmapPageProps {
    onOpenWorkspace: (task: DailyTask) => void
}

function RoadmapPage({
    onOpenWorkspace
}: RoadmapPageProps) {

    // Retrieve daily schedule

    const schedules = getSchedules()

    const schedule = schedules[0]

    // Initialize task statuses from localStorage

    const [taskStatuses, setTaskStatuses] =
        useState<Partial<Record<string, TaskStatus>>>(
            () => {
                try {
                    return schedule
                        ? getProgress(schedule.date)
                        : {}
                } catch (error) {
                    console.error('Failed to load progress:', error)
                    return {}
                }
            }
        )

    // Storage error state

    const [storageError, setStorageError] = useState('')

    // Update and save task status

    function handleStatusChange(
        taskId: string,
        status: TaskStatus
    ) {

        if (!schedule) return

        const updatedStatuses = {
            ...taskStatuses,
            [taskId]: status
        }

        // Update React state

        setTaskStatuses(updatedStatuses)

        // Save progress to localStorage

        try {
            saveProgress(schedule.date, updatedStatuses)
            setStorageError('')
        } catch {
            setStorageError('Progress could not be saved.')
        }
    }


    const [feedbackPreview, setFeedbackPreview] =
        useState<string | null>(null)

    const [feedbackPreviewError, setFeedbackPreviewError] =
        useState('')


    // Handle missing schedule

    if (!schedule) {
        return (
            <section className="roadmap-page">
                <h2>Daily Roadmap</h2>
                <p>No schedule available.</p>
            </section>
        )
    }

    // Calculate total planned duration

    const totalDuration = schedule.tasks.reduce(
        (total, task) => total + task.duration,
        0
    )

    // Calculate daily progress

    const completedTasks = schedule.tasks.filter(
        task => taskStatuses[task.id] === 'completed'
    ).length

    const totalTasks = schedule.tasks.length

    const partialTasks = schedule.tasks.filter(
        task => taskStatuses[task.id] === 'partial'
    ).length

    const progressPercentage = totalTasks > 0
        ? Math.round(
            ((completedTasks + partialTasks * 0.5) / totalTasks) * 100
        )
        : 0

    function handlePreviewFeedback() {

        if (feedbackPreview !== null) {
            setFeedbackPreview(null)
            return
        }

        if (!schedule) return

        try {

            const tasks: TaskFeedbackRecord[] =
                schedule.tasks.map(task => ({
                    taskId: task.id,
                    status: taskStatuses[task.id] ?? 'pending',
                    studyNotes: getKnowledgeEntry(task.id)
                }))

            const feedback = {
                date: schedule.date,
                tasks
            }

            setFeedbackPreview(
                JSON.stringify(feedback, null, 2)
            )

            setFeedbackPreviewError('')

        } catch {
            setFeedbackPreview(null)
            setFeedbackPreviewError(
                'Unable to retrieve study notes.'
            )
        }
    }



    return (
        <section className="roadmap-page">

            <h2>Daily Roadmap</h2>

            {/* Storage Error Message */}

            {storageError && (
                <p role="alert">{storageError}</p>
            )}

            {/* Schedule Header */}

            <div className="roadmap-header">
                <h3>{schedule.date}</h3>
                <p>{schedule.objective}</p>
            </div>

            {/* Schedule Summary */}

            <div className="roadmap-summary">
                <span>Tasks: {totalTasks}</span>
                <span>Duration: {totalDuration} min</span>
            </div>

            {/* Daily Progress Bar */}

            <div className="daily-progress">

                <div className="progress-header">
                    <span>Daily Progress</span>
                    <strong>{progressPercentage}%</strong>
                </div>

                <progress
                    className="progress-track"
                    value={progressPercentage}
                    max={100}
                    aria-label="Daily task completion"
                />

                <p>
                    {completedTasks} of {totalTasks} tasks completed
                    {' · '}
                    {partialTasks} partially completed
                </p>

            </div>

            {/* Task List */}

            <div className="task-list">

                {schedule.tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        status={taskStatuses[task.id] ?? 'pending'}
                        onStatusChange={status =>
                            handleStatusChange(task.id, status)
                        }
                        onOpenWorkspace={onOpenWorkspace}
                    />
                ))}

            </div>

            <section className="feedback-preview">

                <button
                    type="button"
                    className="submit-feedback-button"
                    onClick={handlePreviewFeedback}
                >
                    Preview Daily Feedback
                </button>

                {feedbackPreviewError && (
                    <p role="alert">
                        {feedbackPreviewError}
                    </p>
                )}

                {feedbackPreview !== null && (
                    <pre className="feedback-json">
                        {feedbackPreview}
                    </pre>
                )}

            </section>



            <SubmitFeedback
                date={schedule.date}
                tasks={schedule.tasks.map(task => ({
                    taskId: task.id,
                    status: taskStatuses[task.id] ?? 'pending'
                }))}
            />

        </section>
    )
}

export default RoadmapPage