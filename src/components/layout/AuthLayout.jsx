import { Outlet } from 'react-router-dom';
import '../../styles/auth.css';

export default function AuthLayout() {
  return (
    <main className="auth-shell">
      <section className="auth-aside" aria-label="Link Vault introduction">
        <a className="auth-brand" href="/login" aria-label="Link Vault home">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>link vault</span>
        </a>
        <div className="aside-copy">
          <span className="eyebrow">YOUR SPACE, IN SYNC</span>
          <h1>Every good link deserves a home.</h1>
          <p>Keep the things you find, all in one place. Pick up right where you left off.</p>
        </div>
        <div className="aside-note"><span aria-hidden="true">✦</span> A little more room for what inspires you.</div>
        <div className="aside-orbit orbit-one" /><div className="aside-orbit orbit-two" />
      </section>
      <section className="auth-main">
        <div className="auth-mobile-brand"><span className="brand-mark" aria-hidden="true">L</span> link vault</div>
        <div className="auth-content"><Outlet /></div>
        <footer className="auth-footer">© 2026 Link Vault <span>•</span> Your bookmarks, always within reach</footer>
      </section>
    </main>
  );
}
