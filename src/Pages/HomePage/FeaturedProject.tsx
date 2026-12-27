import { Link } from 'react-router-dom';
import toriMark from '../../assets/Tori_Mark.svg';
import TidyDemo from './TidyDemo';

function FeaturedProject() {
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-heading">
      <div className="featured">
        <div>
          <h2 id="projects-heading">What I'm building</h2>
          <p>
            <strong>Tori</strong> is a free, open source desktop app that organizes messy folders. It shows you the plan before anything moves, and every move can be undone.
          </p>
          <p>Your files stay on your computer, and nothing gets deleted. The beta is available for Windows and Linux.</p>
          <div className="actions">
            <a href="https://github.com/zivejosh/Tori" className="btn tori-link"><img src={toriMark} alt="" width="28" height="28" />View Tori's code</a>
            <Link to="/articles/Announcing_The_Tori_Beta" className="btn">Read about the beta</Link>
          </div>
        </div>
        <TidyDemo />
      </div>
    </section>
  );
}

export default FeaturedProject;
