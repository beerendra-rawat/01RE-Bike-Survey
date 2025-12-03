import "../styles/Footer.css";
import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-brand">Royal Enfield</h3>
          <p>Made Like A Gun — Since 1901</p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">🏠 Home</a></li>
            <li><a href="/about">📖 About</a></li>
            <li><a href="/contact">📞 Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#" className="icon"><FaInstagram /></a>
            <a href="#" className="icon"><FaTwitter /></a>
            <a href="#" className="icon"><FaYoutube /></a>
          </div>
        </div>


      </div>

      {/* Horizontal Line with Icon */}
      <div className="footer-line">
        <span className="line-icon">🏍️</span>
      </div>

      <p className="footer-bottom">
        © 2025 Royal Enfield — All rights reserved.
      </p>
    </footer>
  );
}
