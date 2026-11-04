import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return <main className="landing-page">
    <header className="landing-nav">
      <Link to="/" className="brand"><span className="brand-mark">✚</span> Pharmacy</Link>
      <nav><a href="#home">Home</a><a href="#features">Features</a><a href="#about">About</a><Link className="nav-login" to="/login">♙ Admin Login</Link></nav>
    </header>
    <section className="landing-hero" id="home">
      <div className="hero-copy"><span className="eyebrow">✓ &nbsp; ADMIN PORTAL</span><h1>Welcome to<br/><em>Pharmacy</em> Admin Panel</h1><p>Manage medicines, orders and your pharmacy inventory efficiently from one secure dashboard.</p><Link className="hero-button" to="/login">♙ &nbsp; Login to Admin Panel <span>→</span></Link><div className="hero-trust">Secure access&nbsp; • &nbsp;Inventory control&nbsp; • &nbsp;Order management</div></div>
      <div className="hero-art" aria-label="Pharmacy medical illustration"><div className="art-glow"/><div className="medical-cross">✚</div><div className="medicine-bottle"><b>✚</b><small>PHARMACY</small></div><div className="pill-pack"><i/><i/><i/><i/><i/><i/></div><div className="art-caption">Care • Trust • Health</div></div>
    </section>
    <section className="landing-features" id="features"><div><span>01</span><h3>Medicine inventory</h3><p>Add, review and maintain your medicine catalogue.</p></div><div><span>02</span><h3>Order management</h3><p>Review incoming orders and update fulfilment status.</p></div><div><span>03</span><h3>Protected access</h3><p>Administrative tools are available only to verified admins.</p></div></section>
    <footer id="about">© {new Date().getFullYear()} Pharmacy Admin Portal. Authorized administrators only.</footer>
  </main>;
}
