import { useState, useEffect } from 'react'

import ThemeSwitcher from './components/ThemeSwitcher'
import type { Theme } from './components/ThemeSwitcher'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import type { Page } from './components/Sidebar'

import OverviewPage from './pages/OverviewPage'
import NewsPage from './pages/NewsPage'
import RoadmapPage from './pages/RoadmapPage'

import './App.css'

function App() {

    const [activePage, setActivePage] = useState<Page>('overview')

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

                {activePage === 'overview' && <OverviewPage />}

                {activePage === 'roadmap' && <RoadmapPage />}

                {activePage === 'news' && <NewsPage />}

            </main>

        </div>
    )
}

export default App