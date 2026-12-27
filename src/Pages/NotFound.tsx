import { Link } from 'react-router-dom';
import { usePageMeta } from '../WebTools/usePageMeta';

function NotFound() {
  usePageMeta('Page not found');

  return (
    <div className="wrap page-intro">
      <h1>Page not found</h1>
      <p className="muted">This link may be old or mistyped.</p>
      <div className="actions">
        <Link to="/" className="btn btn-primary">Go home</Link>
        <Link to="/articles" className="btn">Browse articles</Link>
      </div>
    </div>
  );
}

export default NotFound;
