/**
 * Displays the educational material of a roadmap task.
 * Organizes learning content into interactive tabs
 * and connects the study process with the required deliverable.
 *
 * Architectural role: Presentation Layer
 */

import { useState } from 'react'
import { ArrowDown } from 'lucide-react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type {
    TaskLearningMaterial
} from '../types/LearningMaterial'

interface LearningMaterialPanelProps {
    material: TaskLearningMaterial
}

type MaterialTab =
    | 'studyGuide'
    | 'theory'
    | 'examples'
    | 'exercises'
    | 'solutions'

const tabs: { id: MaterialTab; label: string }[] = [
    { id: 'studyGuide', label: 'Study Guide' },
    { id: 'theory', label: 'Theory' },
    { id: 'examples', label: 'Examples' },
    { id: 'exercises', label: 'Exercises' },
    { id: 'solutions', label: 'Solutions' }
]

function LearningMaterialPanel({
    material
}: LearningMaterialPanelProps) {

    const [activeTab, setActiveTab] =
        useState<MaterialTab>('studyGuide')

    return (
        <section className="learning-material-panel">

            {/* Navigation Tabs */}

            <nav
                className="learning-material-tabs"
                aria-label="Learning material sections"
            >

                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        type="button"
                        aria-pressed={activeTab === tab.id}
                        className={
                            `learning-tab ${
                                activeTab === tab.id ? 'active' : ''
                            }`
                        }
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}

            </nav>

            {/* Educational Content */}

            <div className="learning-material-content">

                {activeTab === 'studyGuide' ? (

                    <div className="study-guide">

                        <h3>Learning Objective</h3>

                        <p>{material.studyGuide.objective}</p>

                        {material.studyGuide.references.length > 0 && (
                            <>
                                <h3>Study References</h3>

                                <ul>
                                    {material.studyGuide.references.map(
                                        reference => (
                                            <li key={`${reference.title}-${reference.section}`}>
                                                <strong>
                                                    {reference.title}
                                                </strong>
                                                <p>{reference.section}</p>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </>
                        )}

                        <h3>Key Concepts</h3>

                        <ul>
                            {material.studyGuide.concepts.map(concept => (
                                <li key={concept}>{concept}</li>
                            ))}
                        </ul>

                    </div>

                ) : (

                    <Markdown remarkPlugins={[remarkGfm]}>
                        {material[activeTab]}
                    </Markdown>

                )}

                {/* Continue to Deliverable */}

                <div className="learning-material-footer">

                    <a
                        href="#task-deliverable"
                        className="workspace-button"
                    >
                        Write my deliverable
                        <ArrowDown size={16} />
                    </a>

                </div>

            </div>

        </section>
    )
}

export default LearningMaterialPanel