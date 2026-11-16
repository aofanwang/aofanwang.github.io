import EducationMarks from './education-marks';
import DepthBrand from './depth-brand';
import '../app/about/profile.css';

export default function PortfolioProjectHeader() {
  return <header className="wrap header profile-site-header">
    <div className="identity">
      <div className="identity-brand-row"><DepthBrand documentNavigation /><EducationMarks /></div>
      <p className="identity-line">Educator · Learning designer · Researcher · Builder</p>
    </div>
    {/* Native links avoid client routing on the static Pages deployment. */}
    {/* eslint-disable-next-line next/no-html-link-for-pages */}
    <nav aria-label="Main navigation"><a href="/">Home</a><a href="/about">About Me</a><a href="/projects">Projects</a><a href="/contact">Contact</a></nav>
  </header>;
}
