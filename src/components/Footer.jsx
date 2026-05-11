import { profile, navLinks } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="footer">
      <div className="container footer__inner">
        {/* Logo & copy */}
        <div className="footer__brand">
          <a href="#hero" className="footer__logo">
            <span className="footer__logo-icon">MP</span>
            <span>Max<span className="gradient-text">Patel</span></span>
          </a>
          <p className="footer__tagline">{profile.tagline}</p>
          <p className="footer__copy">© {year} Max Patel. Built with React + Vite 💜</p>
        </div>

        {/* Nav */}
        <div className="footer__nav">
          <p className="footer__nav-title">Navigation</p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div className="footer__connect">
          <p className="footer__nav-title">Connect</p>
          <ul>
            <li><a href={profile.github}   target="_blank" rel="noreferrer" className="footer__nav-link">GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer__nav-link">LinkedIn</a></li>
            <li><a href={profile.twitter}  target="_blank" rel="noreferrer" className="footer__nav-link">Twitter</a></li>
            <li><a href={`mailto:${profile.email}`} className="footer__nav-link">Email</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bar">
        <div className="footer__bar-gradient" />
      </div>
    </footer>
  );
}
