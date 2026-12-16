import type { DailyNews } from '../types/NewsArticle'

const newsModules = import.meta.glob<DailyNews>(
    '../data/news/*.json',
    {
        eager: true,
        import: 'default'
    }
)

export function getNews(): DailyNews[] {
    return Object.values(newsModules).sort(
        (a, b) => b.date.localeCompare(a.date)
    )
}