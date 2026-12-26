import { PROFILE } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {year} {PROFILE.name}. Built with React &amp; Vite.
        </p>

        <div className="footer-links">
          <a href="#about" className="footer-link">
            About
          </a>
          <a href="#projects" className="footer-link">
            Projects
          </a>
          <a href="#skills" className="footer-link">
            Skills
          </a>
          <a href="#top" className="footer-link footer-top-btn">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}