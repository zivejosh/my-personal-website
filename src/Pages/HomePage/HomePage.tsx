import HeroSection from './HeroSection';
import FeaturedProject from './FeaturedProject';
import Experience from './Experience';
import ArticlesProjectGrid from './ArticlesProjectGrid';
import Categories from './Categories';
import { usePageMeta } from '../../WebTools/usePageMeta';
import './HomePage.css';

function HomePage() {
  usePageMeta('Code & Commentary');

  return (
    <>
      <HeroSection />
      <FeaturedProject />
      <Experience />
      <ArticlesProjectGrid />
      <Categories />
    </>
  );
}

export default HomePage;
