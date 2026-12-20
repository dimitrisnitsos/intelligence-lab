/**
 * Provides the personal knowledge workspace.
 * Displays learning areas, notes, exercises
 * and research experiments.
 */

function AIGuruPage() {
    return (
        <section className="ai-guru-page">

            <h2>AI Guru</h2>

            <p>Personal Knowledge Workspace</p>

            <div className="knowledge-dashboard">

                <h3>Knowledge Areas</h3>

                <div className="knowledge-area">
                    <h4>Linear Algebra</h4>
                </div>

                <div className="knowledge-area">
                    <h4>Python & NumPy</h4>
                </div>

            </div>

        </section>
    )
}

export default AIGuruPage