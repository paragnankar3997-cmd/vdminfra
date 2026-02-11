import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { getTeamMembers } from '../api/team';
import './About.css';

const About = () => {
    const [teamMembers, setTeamMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTeamMembers()
            .then(setTeamMembers)
            .catch(() => {
                // Fallback to static data
                setTeamMembers([
                    { name: 'MAHENDRA B. NIKAM', role: 'Founder', credentials: 'DCE, BE CIVIL', experience: '22+ Years Experience', contact: '+91 8329671271', photoUrl: '/images/team-mahendra.png' },
                    { name: 'DARSHAN S. SONGIRE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 9637696595', photoUrl: '/images/team-darshan.png' },
                    { name: 'DURGESH DESHPANDE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 9923500922', photoUrl: '/images/team-durgesh.png' },
                    { name: 'VISHAL SONAWANE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 7769871371', photoUrl: '/images/team-vishal.png' },
                    { name: 'YOGESH WALKHADE', role: 'Business Development', credentials: 'BE CIVIL', experience: '', contact: '+91 7387353535', photoUrl: '/images/team-yogesh.png' },
                ]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="about">
            <Hero
                title="ABOUT US"
                backgroundImage="/images/hero2.jpg"
            />

            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <h2 className="section-title">Our Story</h2>
                        <p>
                            VDM Infra Pune was founded with a vision to revolutionize the infrastructure
                            development sector through innovative techniques and unwavering commitment to quality.
                            Mr. Mahendra B. Nikam completed Civil Engineering in 2003 and the firm VDM INFRA PUNE
                            was started in 2021. We have grown into a trusted name in civil construction and
                            real estate development.
                        </p>
                        <p>
                            Our journey began with a simple mission: to provide cutting-edge infrastructure solutions
                            that combine traditional construction expertise with modern technology. Today, we stand
                            as a testament to that vision, having successfully completed numerous projects across
                            various sectors.
                        </p>
                    </div>

                    <div className="vision-mission">
                        <div className="vm-card">
                            <h3>Our Vision</h3>
                            <p>
                                To be the leading infrastructure development company recognized for innovation,
                                quality, and sustainable construction practices.
                            </p>
                        </div>
                        <div className="vm-card">
                            <h3>Our Mission</h3>
                            <p>
                                To deliver exceptional infrastructure solutions that exceed client expectations
                                through innovative techniques, skilled professionals, and commitment to excellence.
                            </p>
                        </div>
                    </div>

                    <div className="team-section">
                        <h2 className="section-title">Meet the Team</h2>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>Loading team...</div>
                        ) : (
                            <div className="team-grid">
                                {teamMembers.map((member, index) => (
                                    <div key={member.id || index} className="team-member">
                                        <div className="team-photo">
                                            <img src={member.photoUrl || member.photo} alt={member.name} />
                                        </div>
                                        <h4>{member.name}</h4>
                                        <p className="team-title">{member.role || member.title}</p>
                                        <p className="team-credentials">{member.credentials}</p>
                                        {member.experience && <p className="team-experience">{member.experience}</p>}
                                        <p className="team-contact">{member.contact}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="founder-note">
                        <blockquote>
                            <p>"Remember why you started..."</p>
                            <footer>— Durgesh Deshpande, Co-Founder</footer>
                        </blockquote>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
