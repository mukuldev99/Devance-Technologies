import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer container">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        <p className="footer-love">Built with React & Vite.</p>
      </div>
    </footer>
  );
}
