/**
 * Displays the daily learning and development roadmap.
 * Retrieves the latest schedule, renders individual tasks,
 * manages task statuses and calculates daily progress.
 */

import { useState } from 'react'

import TaskCard from '../components/TaskCard'
import { getSchedules } from '../services/roadmapService'
import type { TaskStatus } from '../types/DailyProgress'

function RoadmapPage() {

    // Task status state

    const [taskStatuses, setTaskStatuses] =
        useState<Partial<Record<string, TaskStatus>>>({})

    // Update task status

    function handleStatusChange(
        taskId: string,
        status: TaskStatus
    ) {
        setTaskStatuses(previous => ({
            ...previous,
            [taskId]: status
        }))
    }

    // Retrieve daily schedule

    const schedules = getSchedules()

    const schedule = schedules[0]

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

    const progressPercentage = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0

    return (
        <section className="roadmap-page">

            <h2>Daily Roadmap</h2>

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
                </p>

            </div>

            {/* Task List */}

            <div className="task-list">

                {schedule.tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        status={
                            taskStatuses[task.id] ?? 'pending'
                        }
                        onStatusChange={status =>
                            handleStatusChange(task.id, status)
                        }
                    />
                ))}

            </div>

        </section>
    )
}

export default RoadmapPage