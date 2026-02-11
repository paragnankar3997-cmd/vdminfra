import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>VDM INFRA PUNE</h3>
                        <p>Providing innovative infrastructure solutions for your construction needs.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <nav className="footer-nav">
                            <Link to="/">Home</Link>
                            <Link to="/about">About</Link>
                            <Link to="/projects">Projects</Link>
                            <Link to="/faq">FAQ</Link>
                            <Link to="/contact">Contact</Link>
                        </nav>
                    </div>

                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <p>S.NO.164/1246, Flat No 11</p>
                        <p>Laxmi Plaza Apartments</p>
                        <p>Baner, Pune - 411 045</p>
                        <p className="phone">+91 99224 08756</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 VDM Infra Pune. All rights reserved.</p>
                    <button onClick={scrollToTop} className="back-to-top">
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
