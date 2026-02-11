import Hero from '../components/Hero';
import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <div className="contact">
            <Hero
                title="CONTACT US"
                subtitle="Get in Touch"
                backgroundImage="/images/hero3.jpg"
            />

            <section className="section">
                <div className="container">
                    <div className="contact-content">
                        <div className="contact-info">
                            <h2>Our Office</h2>
                            <div className="info-item">
                                <h4>Head Office</h4>
                                <p>S.NO.164/1246, Flat No 11</p>
                                <p>Laxmi Plaza Apartments</p>
                                <p>Baner, Pune - 411 045</p>
                            </div>
                            <div className="info-item">
                                <h4>Phone</h4>
                                <p className="phone">+91 99224 08756</p>
                            </div>
                            <div className="info-item">
                                <h4>Business Hours</h4>
                                <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                                <p>Sunday: Closed</p>
                            </div>
                        </div>

                        <div className="contact-form-wrapper">
                            <h2>Send us a Message</h2>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Your Phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <textarea
                                        name="message"
                                        placeholder="Your Message"
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn">Send Message</button>
                            </form>
                        </div>
                    </div>

                    <div className="map-section">
                        <h2 className="section-title">Find Us</h2>
                        <div className="map-container">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60523.3696117878!2d73.78804402420865!3d18.541975538338345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf56ff95befb%3A0x25ec4194f7c25a0e!2sVDM%20Infra%20Pune!5e0!3m2!1sen!2sin!4v1624425246131!5m2!1sen!2sin"
                                width="100%"
                                height="450"
                                style={{ border: '2px solid var(--color-black)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="VDM Infra Pune Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
