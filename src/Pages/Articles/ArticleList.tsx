import { Link } from 'react-router-dom';
import type { Article } from '../../data/articlesData';
import './ArticleList.css';

interface ArticleListProps {
  articles: Article[];
  /** Heading level for article titles, one below the heading above the list. */
  heading?: 'h2' | 'h3';
}

export function ArticleList({ articles, heading: Heading = 'h3' }: ArticleListProps) {
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.id} className="article-row">
          <p className="muted">{article.date}</p>
          <div>
            <Heading><Link to={`/articles/${article.id}`}>{article.title}</Link></Heading>
            <p className="muted">{article.excerpt}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
