import type { DailyTask } from '../types/DailySchedule'

import { BookOpen, Clock, Target, GitBranch } from 'lucide-react'

import KnowledgeEditor from '../components/KnowledgeEditor'

interface AIGuruPageProps {
    task: DailyTask | null
}

function AIGuruPage({ task }: AIGuruPageProps) {

    return (
        <section className="ai-guru-page">

            {/* Page Header */}

            <div className="guru-page-header">

                <BookOpen size={32} />

                <div>
                    <h2>AI Guru</h2>
                    <p>Personal Knowledge Workspace</p>
                </div>

            </div>

            {task ? (

                <div className="knowledge-workspace">

                    <article className="workspace-task-card">

                        {/* Task Metadata */}

                        <div className="workspace-task-header">

                            <span className="task-category">
                                {task.category}
                            </span>

                            <span className="task-duration">
                                <Clock size={16} />
                                {task.duration} min
                            </span>

                        </div>

                        {/* Task Title */}

                        <h3 className="workspace-task-title">
                            {task.title}
                        </h3>

                        {/* Study Objective */}

                        <div className="workspace-objective">

                            <h4>Study Objective</h4>

                            <p>{task.description}</p>

                        </div>

                        {/* Deliverable */}

                        <div className="workspace-deliverable">

                            <div className="workspace-label">
                                <Target size={18} />
                                Deliverable
                            </div>

                            <p>{task.deliverable}</p>

                        </div>

                        {/* Repository */}

                        <div className="workspace-repository">

                            <GitBranch size={16} />
                            <span>{task.repository}</span>

                        </div>

                    </article>

                    <KnowledgeEditor
                        key={task.id}
                        taskId={task.id}
                    />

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