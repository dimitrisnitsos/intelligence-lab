import { useState } from 'react'

import {
    LayoutDashboard,
    Milestone,
    BookOpen,
    Bot,
    Newspaper,
    FlaskConical,
    ChartColumn,
    PanelLeftClose,
    PanelLeftOpen
} from 'lucide-react'



export type Page = 'overview' | 'news' | 'roadmap' | 'ai-guru' | 'agent-core' | 'research' | 'progress'

interface SidebarProps {
    activePage: Page
    onPageChange: (page: Page) => void
}

function Sidebar({ activePage, onPageChange }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

            <button
                type="button"
                className="sidebar-toggle"
                onClick={() => setCollapsed(previous => !previous)}
                aria-expanded={!collapsed}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </button>

            <nav className="sidebar-nav">

                <button
                    type="button"
                    title="Overview"
                    aria-label="Overview"
                    className={activePage === 'overview' ? 'active' : ''}
                    onClick={() => onPageChange('overview')}
                >
                    <LayoutDashboard />
                    <span>Overview</span>
                </button>

                <button
                    type="button"
                    title="Roadmap"
                    aria-label="Roadmap"
                    className={activePage === 'roadmap' ? 'active' : ''}
                    onClick={() => onPageChange('roadmap')}
                >
                    <Milestone />
                    <span>Roadmap</span>
                </button>

                <button
                    type="button"
                    title="AI Guru"
                    aria-label="AI Guru"
                    className={activePage === 'ai-guru' ? 'active' : ''}
                    onClick={() => onPageChange('ai-guru')}
                >
                    <BookOpen />
                    <span>AI Guru</span>
                </button>

                <button aria-label="Agent Core" title="Agent Core">
                    <Bot />
                    <span>Agent Core</span>
                </button>

                <button
                    type="button"
                    title="AI News"
                    aria-label="AI News"
                    className={activePage === 'news' ? 'active' : ''}
                    onClick={() => onPageChange('news')}
                >
                    <Newspaper />
                    <span>AI News</span>
                </button>





                <button aria-label="Research" title="Research">
                    <FlaskConical />
                    <span>Research</span>
                </button>

                <button aria-label="Progress" title="Progress">
                    <ChartColumn />
                    <span>Progress</span>
                </button>

            </nav>
        </aside>
    )
}

export default Sidebar