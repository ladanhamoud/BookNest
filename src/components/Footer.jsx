function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>BookNest</h2>
          <p>
            Discover your next favorite book.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#books">Books</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>info@booknest.com</p>
          <p>Mogadishu, Somalia</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BookNest. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;