/**
 * Displays the selected task workspace,
 * its educational material and personal study notes.
 */

import type { DailyTask } from '../types/DailySchedule'

import { BookOpen, Clock, Target, GitBranch } from 'lucide-react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import KnowledgeEditor from '../components/KnowledgeEditor'
import LearningMaterialPanel from '../components/LearningMaterialPanel'

import {
    getTaskLearningMaterial
} from '../services/learningMaterialService'

interface AIGuruPageProps {
    task: DailyTask | null
}

function AIGuruPage({ task }: AIGuruPageProps) {

    // Retrieve educational material for the selected task

    const material = task
        ? getTaskLearningMaterial(task.id)
        : undefined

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

                    {/* Task Overview */}

                    <article className="workspace-task-card">

                        <div className="workspace-task-header">

                            <span className="task-category">
                                {task.category}
                            </span>

                            <span className="task-duration">
                                <Clock size={16} />
                                {task.duration} min
                            </span>

                        </div>

                        <h3 className="workspace-task-title">
                            {task.title}
                        </h3>

                        {/* Fallback for tasks without learning material */}

                        {!material && (

                            <div className="workspace-objective">

                                <h4>Study Objective</h4>

                                <Markdown remarkPlugins={[remarkGfm]}>
                                    {task.description}
                                </Markdown>

                            </div>

                        )}

                        {/* Deliverable */}

                        <div className="workspace-deliverable">

                            <div className="workspace-label">
                                <Target size={18} />
                                Deliverable
                            </div>

                            <Markdown remarkPlugins={[remarkGfm]}>
                                {task.deliverable}
                            </Markdown>

                        </div>

                        {/* Repository */}

                        <div className="workspace-repository">

                            <GitBranch size={16} />
                            <span>{task.repository}</span>

                        </div>

                    </article>

                    {/* Learning Material */}

                    {material ? (

                        <LearningMaterialPanel
                            key={`material-${task.id}`}
                            material={material}
                        />

                    ) : (

                        <p className="learning-material-unavailable">
                            Detailed learning material is not
                            available for this task yet.
                        </p>

                    )}

                    {/* Personal Study Notes */}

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