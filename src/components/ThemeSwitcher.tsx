import { Moon, Sun, Contrast } from 'lucide-react'

export type Theme = 'dark' | 'gray' | 'light'

interface ThemeSwitcherProps {
    theme: Theme
    onThemeChange: (theme: Theme) => void
}

function ThemeSwitcher({
    theme,
    onThemeChange
}: ThemeSwitcherProps) {

    return (
        <div className="theme-switcher">

            <button
                type="button"
                title="Dark theme"
                aria-label="Dark theme"
                aria-pressed={theme === 'dark'}
                className={theme === 'dark' ? 'active' : ''}
                onClick={() => onThemeChange('dark')}
            >
                <Moon size={18} />
            </button>

            <button
                type="button"
                title="Gray theme"
                aria-label="Gray theme"
                aria-pressed={theme === 'gray'}
                className={theme === 'gray' ? 'active' : ''}
                onClick={() => onThemeChange('gray')}
            >
                <Contrast size={18} />
            </button>

            <button
                type="button"
                title="Light theme"
                aria-label="Light theme"
                aria-pressed={theme === 'light'}
                className={theme === 'light' ? 'active' : ''}
                onClick={() => onThemeChange('light')}
            >
                <Sun size={18} />
            </button>

        </div>
    )
}

export default ThemeSwitcher