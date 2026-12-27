import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import avatar from '../assets/Home_Page_Assets/Josh_Zive_Avatar.webp';
import './NavBar.css';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className="site-header glass">
      <div className="wrap header-row">
        <Link to="/" className="branding" onClick={close}>
          <img src={avatar} alt="" width="40" height="40" className="avatar" />
          Joshua Zive
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="btn menu-toggle"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={isOpen ? 'site-nav open' : 'site-nav'}>
          <ul>
            <li><NavLink to="/" end onClick={close}>Home</NavLink></li>
            <li><Link to="/#projects" onClick={close}>Projects</Link></li>
            <li><Link to="/#experience" onClick={close}>Experience</Link></li>
            <li><NavLink to="/articles" onClick={close}>Articles</NavLink></li>
            <li><Link to={{ hash: 'contact' }} className="btn btn-primary" onClick={close}>Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
