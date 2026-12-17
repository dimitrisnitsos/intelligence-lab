import NewsCard from '../components/NewsCard'
import { getNews } from '../services/newsService'

function NewsPage() {

    const news = getNews()

    return (
        <section className="news-section">

            <h2>AI News Center</h2>

            {news.map(day => (
                <div key={day.date} className="news-day">

                    <h3>{day.date}</h3>

                    {day.articles.map(article => (
                        <NewsCard
                            key={article.id}
                            article={article}
                        />
                    ))}

                </div>
            ))}

        </section>
    )
}

export default NewsPage