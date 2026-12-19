/**
 * Displays the daily learning and development roadmap.
 * Retrieves the latest schedule and renders its objective,
 * total duration and individual tasks.
 */

import TaskCard from '../components/TaskCard'
import { getSchedules } from '../services/roadmapService'

function RoadmapPage() {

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

    const totalDuration = schedule.tasks.reduce(
        (total, task) => total + task.duration,
        0
    )

    return (
        <section className="roadmap-page">

            <h2>Daily Roadmap</h2>

            <div className="roadmap-header">
                <h3>{schedule.date}</h3>
                <p>{schedule.objective}</p>
            </div>

            <div className="roadmap-summary">
                <span>Tasks: {schedule.tasks.length}</span>
                <span>Duration: {totalDuration} min</span>
            </div>

            <div className="task-list">

                {schedule.tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                    />
                ))}

            </div>

        </section>
    )
}

export default RoadmapPage