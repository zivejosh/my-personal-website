import resumePDF from '../../assets/Home_Page_Assets/Joshua_Zive_Resume-v4.pdf';
import AnnotatedPhoto from './AnnotatedPhoto';

function HeroSection() {
  return (
    <section className="hero flannel">
      <div className="wrap hero-row">
        <div>
          <h1><span>I'm Josh Zive.</span> I build software, and sometimes the computer it runs on.</h1>
          <p>
            I study computer science and math at Queen's University. I make open source tools and write about technology, security, and personal growth.
          </p>
          <div className="actions">
            <a href={resumePDF} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View my resume</a>
            <a href="https://github.com/zivejosh" className="btn">See my GitHub</a>
          </div>
        </div>
        <AnnotatedPhoto />
      </div>
    </section>
  );
}

export default HeroSection;
