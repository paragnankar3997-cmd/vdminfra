import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ImageGallery from '../components/ImageGallery';
import './Home.css';

const Home = () => {
    const services = [
        {
            icon: '🏗️',
            title: 'Civil Construction Works',
            description: 'Design, construction, and maintenance of roads, bridges, canals, dams, and other infrastructure projects.'
        },
        {
            icon: '🏘️',
            title: 'Real Estate Development',
            description: 'Purchase of raw land, renovation, and sale of developed land for residential and commercial purposes.'
        },
        {
            icon: '🤝',
            title: 'Joint Ventures Project',
            description: 'Development of residential and commercial projects through strategic partnerships and collaborations.'
        }
    ];

    const techniques = [
        {
            title: 'Plasma',
            description: 'Pulse Plasma technique for hard rock fragmentation without vibration and noise.'
        },
        {
            title: 'Bore Blast',
            description: 'Controlled design blasting for precise excavation and rock breaking.'
        },
        {
            title: 'Chemical',
            description: 'Expansive chemical techniques for safe and effective rock fragmentation.'
        }
    ];

    const projects = [
        { title: 'Roadway Formation', src: '/images/work1.jpg' },
        { title: 'Sub-grade Preparation', src: '/images/work10.jpg' },
        { title: 'Quarry Operations', src: '/images/work12.jpg' },
        { title: 'Canal Works', src: '/images/work13.jpg' },
        { title: 'Bridge Construction', src: '/images/work14.jpg' },
        { title: 'Dam Projects', src: '/images/work15.jpg' },
        { title: 'Hard Rock Excavation', src: '/images/work18.jpg' },
        { title: 'Controlled Blasting', src: '/images/work52.jpg' },
        { title: 'Rock Fragmentation', src: '/images/work59.jpg' }
    ];

    return (
        <div className="home">
            <Hero
                title="GIVING SOLUTIONS TO YOUR WORK"
                subtitle="Innovative Infrastructure Solutions"
                backgroundImage="/images/hero1.jpg"
            />

            <section className="section services-section">
                <div className="container">
                    <h2 className="section-title">Our Core Services</h2>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section who-we-are">
                <div className="container">
                    <div className="who-we-are-content">
                        <div className="who-we-are-text">
                            <h2 className="section-title">Who We Are?</h2>
                            <p>
                                VDM Infra Pune is a leading infrastructure development company specializing in
                                civil construction, real estate development, and innovative construction techniques.
                                With years of experience and a commitment to excellence, we deliver high-quality
                                infrastructure solutions that meet the evolving needs of our clients.
                            </p>
                            <p>
                                Our team of experienced professionals combines technical expertise with innovative
                                approaches to tackle complex construction challenges. We pride ourselves on our
                                ability to deliver projects on time and within budget while maintaining the highest
                                standards of quality and safety.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section techniques-section">
                <div className="container">
                    <h2 className="section-title">Our Specialized Techniques</h2>
                    <div className="techniques-grid">
                        {techniques.map((technique, index) => (
                            <div key={index} className="technique-card">
                                <h3>{technique.title}</h3>
                                <p>{technique.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section projects-section">
                <div className="container">
                    <h2 className="section-title">Our Work</h2>
                    <ImageGallery images={projects} />
                </div>
            </section>
        </div>
    );
};

export default Home;
