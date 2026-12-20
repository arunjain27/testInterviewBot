import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <div>© {new Date().getFullYear()} CloakCue Desktop Assistant. Built for live meetings &amp; technical interviews.</div>
        <div className="footerLinks">
          <Link to="/download">Download</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/refund">Refund Policy</Link>
        </div>
      </div>
    </footer>
  );
}
