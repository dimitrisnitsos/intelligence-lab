import type { NewsArticle } from '../types/NewsArticle'

interface NewsCardProps {
    article: NewsArticle
}

function NewsCard({ article }: NewsCardProps) {
    return (
        <article className="news-card">

            <span className="news-category">
                {article.category}
            </span>

            <h2>{article.title}</h2>

            <p>{article.summary}</p>

            <h3>Why it matters</h3>

            <p>{article.significance}</p>

            <small>Source: {article.source}</small>

        </article>
    )
}

export default NewsCard