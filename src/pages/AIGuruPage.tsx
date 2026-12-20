/**
 * Provides the personal knowledge workspace.
 * Displays learning areas, notes, exercises
 * and research experiments.
 */

import type { DailyTask } from '../types/DailySchedule'

interface AIGuruPageProps {
    task: DailyTask | null
}

function AIGuruPage({ task }: AIGuruPageProps) {
    return (
        <section className="ai-guru-page">

            <h2>AI Guru</h2>

            <p>Personal Knowledge Workspace</p>

            {task ? (
                <div className="knowledge-workspace">

                    <h3>{task.title}</h3>

                    <p>{task.category}</p>

                    <p>{task.description}</p>

                    <div className="task-deliverable">
                        <strong>Deliverable</strong>
                        <p>{task.deliverable}</p>
                    </div>

                </div>
            ) : (
                <div className="knowledge-dashboard">

                    <h3>Knowledge Areas</h3>

                    <div className="knowledge-area">
                        <h4>Linear Algebra</h4>
                    </div>

                    <div className="knowledge-area">
                        <h4>Python & NumPy</h4>
                    </div>

                </div>
            )}

        </section>
    )
}

export default AIGuruPage