import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import resumePDF from '../../assets/Home_Page_Assets/Joshua_Zive_Resume-v5.pdf';
import './Footer.css';

const EMAIL = 'zivejoshua7@gmail.com';

function Footer() {
  const [status, setStatus] = useState('');

  const signoffRef = useRef<HTMLParagraphElement>(null);

  // Sign the page the first time the sign-off scrolls into view. Watches the whole line,
  // because the unsigned signature is clipped away and never counts as visible.
  useEffect(() => {
    const signoff = signoffRef.current;
    if (!signoff) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        signoff.classList.add('signed');
        observer.disconnect();
      }
    }, { threshold: 0.8 });
    observer.observe(signoff);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('Email copied');
    } catch {
      setStatus('Copy failed. Please select the address instead.');
    }
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <footer className="site-footer flannel" id="contact">
      <div className="wrap footer-row">
        <div>
          <h2>Get in touch</h2>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <div className="copy-row">
            <button type="button" className="btn" onClick={copyEmail}>Copy email</button>
            <span role="status" className="muted">{status}</span>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul>
            <li><a href={resumePDF} target="_blank" rel="noopener noreferrer">Resume</a></li>
            <li><a href="https://github.com/zivejosh">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/joshua-zive-675a541b5/">LinkedIn</a></li>
            <li><Link to="/articles">Articles</Link></li>
          </ul>
        </nav>
        <p className="signoff" ref={signoffRef}>
          <span className="signature">Josh</span>
          <span className="muted">Thanks for stopping by.</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
