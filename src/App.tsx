import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage';
import Articles from './Pages/Articles/Articles';
import NotFound from './Pages/NotFound';
import Footer from './Pages/HomePage/Footer';
import NavBar from './WebTools/NavBar';
import ScrollToTop from './WebTools/ScrollToTop';

// Loaded on demand so the markdown renderer isn't part of the first page load.
const ArticleViewer = lazy(() => import('./Pages/Articles/ArticleViewer'));

function Layout() {
  return (
    <>
      <a href="#main" className="skip-link btn">Skip to content</a>
      <NavBar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="wrap page-intro muted">Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<Articles />} />
          {/* Splat, because article IDs can include folders */}
          <Route path="/articles/*" element={<ArticleViewer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
