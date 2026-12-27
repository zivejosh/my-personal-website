import { Link } from 'react-router-dom';
import { articlesStack } from '../../data/articlesData';
import { ArticleList } from '../Articles/ArticleList';

function ArticlesProjectGrid() {
  return (
    <section className="section wrap" id="articles" aria-labelledby="articles-heading">
      <div className="section-heading">
        <h2 id="articles-heading">What I've been writing</h2>
        <Link to="/articles">All articles</Link>
      </div>
      <p className="section-lead">Thoughts on technology, and the people who use it.</p>
      <ArticleList articles={articlesStack.slice(0, 3)} />
    </section>
  );
}

export default ArticlesProjectGrid;
