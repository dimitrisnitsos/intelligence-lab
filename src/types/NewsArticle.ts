export interface NewsArticle {
    id: string
    title: string
    category: string
    source: string
    url: string | null
    summary: string
    significance: string
    roadmap_relevance: string[]
}

export interface DailyNews {
    date: string
    articles: NewsArticle[]
}