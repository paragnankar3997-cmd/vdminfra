import './Hero.css';

const Hero = ({ title, subtitle, backgroundImage = '/images/hero1.jpg' }) => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">{title}</h1>
                {subtitle && <p className="hero-subtitle">{subtitle}</p>}
            </div>
        </section>
    );
};

export default Hero;
