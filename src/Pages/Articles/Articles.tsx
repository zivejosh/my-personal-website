import { articlesStack } from '../../data/articlesData';
import { usePageMeta } from '../../WebTools/usePageMeta';
import { ArticleList } from './ArticleList';

function Articles() {
  usePageMeta('Articles', 'Articles by Joshua Zive on software development, technology, and personal growth.');

  return (
    <div className="wrap">
      <header className="page-intro">
        <h1>Articles</h1>
        <p className="muted">Explore my latest thoughts, tutorials, and deep-dives into software development and technology trends.</p>
      </header>
      <section className="section" aria-label="All articles">
        <ArticleList articles={articlesStack} heading="h2" />
      </section>
    </div>
  );
}

export default Articles;
