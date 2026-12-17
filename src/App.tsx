import { useState } from 'react'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import type { Page } from './components/Sidebar'

import OverviewPage from './pages/OverviewPage'
import NewsPage from './pages/NewsPage'

import './App.css'

function App() {

    const [activePage, setActivePage] = useState<Page>('overview')

    return (
        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                onPageChange={setActivePage}
            />

            <main className="main-content">

                <Header />

                {activePage === 'overview' && <OverviewPage />}

                {activePage === 'news' && <NewsPage />}

            </main>

        </div>
    )
}

export default App