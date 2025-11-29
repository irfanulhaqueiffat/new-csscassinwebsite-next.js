// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} css-casino. All rights reserved.</div>
        <div className="footer-links">
          <a href="#">Responsible Gaming</a>
          <a href="#">Terms &amp; Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
