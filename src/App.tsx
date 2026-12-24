import { useState, useEffect } from 'react'

import ThemeSwitcher from './components/ThemeSwitcher'
import type { Theme } from './components/ThemeSwitcher'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import type { Page } from './components/Sidebar'

import OverviewPage from './pages/OverviewPage'
import NewsPage from './pages/NewsPage'
import RoadmapPage from './pages/RoadmapPage'
import AIGuruPage from './pages/AIGuruPage'

import type { DailyTask } from './types/DailySchedule'

import './App.css'

function App() {

    // Active page state

    const [activePage, setActivePage] =
        useState<Page>('overview')

    // Selected workspace task

    const [selectedTask, setSelectedTask] =
        useState<DailyTask | null>(null)

    // Open the workspace of a specific task

    function handleOpenWorkspace(task: DailyTask) {

        setSelectedTask(task)

        setActivePage('ai-guru')
    }

    // Theme state

    const [theme, setTheme] = useState<Theme>(() => {

        const savedTheme = localStorage.getItem('theme')

        if (
            savedTheme === 'dark' ||
            savedTheme === 'gray' ||
            savedTheme === 'light'
        ) {
            return savedTheme
        }

        return 'dark'
    })

    // Apply and persist theme

    useEffect(() => {

        document.documentElement.dataset.theme = theme

        localStorage.setItem('theme', theme)

    }, [theme])

    return (
        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                onPageChange={setActivePage}
            />

            <main className="main-content">

                <ThemeSwitcher
                    theme={theme}
                    onThemeChange={setTheme}
                />

                <Header />

                {/* Overview Page */}

                {activePage === 'overview' && (
                    <OverviewPage />
                )}

                {/* Roadmap Page */}

                {activePage === 'roadmap' && (
                    <RoadmapPage
                        onOpenWorkspace={handleOpenWorkspace}
                    />
                )}

                {/* AI News Page */}

                {activePage === 'news' && (
                    <NewsPage />
                )}

                {/* AI Guru Page */}

                {activePage === 'ai-guru' && (
                    <AIGuruPage
                        task={selectedTask}
                        onBackToRoadmap={() => setActivePage('roadmap')}
                    />
                )}

            </main>

        </div>
    )
}

export default App