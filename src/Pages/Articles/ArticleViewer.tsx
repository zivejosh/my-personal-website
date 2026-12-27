import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { articlesStack, type Article } from '../../data/articlesData';
import { usePageMeta } from '../../WebTools/usePageMeta';
import NotFound from '../NotFound';
import './ArticleViewer.css';

function ArticleBody({ article }: { article: Article }) {
  usePageMeta(article.title, article.excerpt || undefined);

  // The page title is the h1. Articles that start at ### would skip a level, so promote those to h2.
  const skipsH2 = !/^##? /m.test(article.content ?? '');

  return (
    <article className="wrap article">
      <Link to="/articles">Back to all articles</Link>
      <header>
        <h1>{article.title}</h1>
        <p className="muted">By {article.author} on {article.date}</p>
      </header>
      {article.excerpt && <p className="article-lead">{article.excerpt}</p>}
      {article.imageUrl && <img src={article.imageUrl} alt="" className="article-hero" />}
      <div className="article-text">
        {article.content
          ? <ReactMarkdown components={skipsH2 ? { h3: 'h2' } : undefined}>{article.content}</ReactMarkdown>
          : <p>Full article content coming soon.</p>}
      </div>
    </article>
  );
}

function ArticleViewer() {
  const id = useParams()['*'];
  const article = articlesStack.find((a) => a.id === id);
  return article ? <ArticleBody article={article} /> : <NotFound />;
}

export default ArticleViewer;
