import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebookF, FaBookOpen } from 'react-icons/fa';


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About Section */}

        <div className="footer-section">
          <h2 className="footer-logo"><FaBookOpen /> BOOK STORE </h2>
          <p> Discover your next favorite book. Explore amazing stories, inspiring ideas,
            and wonderful collections for every reader. </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: bookstore@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Kerala, India</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /> </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"> <FaFacebookF /> </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Book Store.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;