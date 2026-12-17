
import './Footer.css';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <h2>LetsDoYatra ✈</h2>

      <p>Explore the world. Create unforgettable memories.</p>

      
<div className="footer-links">
  <span><Link to="/">Home</Link></span>

  <span><Link to="/destinations">Destinations</Link></span>

  <span><Link to="/packages">Packages</Link></span>

  <span><Link to="/about">About Us</Link></span>

  <span><Link to="/contact">Contact</Link></span>
</div>

<p className="copyright">
  © 2026 LetsDoYatra. All Rights Reserved.
</p>
    </footer>
  );
}

export default Footer;
