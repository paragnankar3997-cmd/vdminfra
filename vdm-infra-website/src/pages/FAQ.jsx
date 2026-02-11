import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { getFAQs } from '../api/faqs';
import './FAQ.css';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getFAQs()
            .then(setFaqs)
            .catch(() => {
                // Fallback to static data
                setFaqs([
                    { question: 'What is the Plasma technique?', answer: 'Pulse Plasma is an innovative technique for hard rock fragmentation that operates without vibration and noise, making it ideal for sensitive environments and urban areas.' },
                    { question: 'What is Chemical rock fragmentation?', answer: 'Chemical rock fragmentation uses expansive chemical compounds to break rocks safely and effectively without the use of explosives, reducing environmental impact.' },
                    { question: 'What is Diamond Wire Cutting?', answer: 'Diamond Wire Cutting is a precision cutting technique used for concrete and rock cutting with minimal vibration and dust, perfect for delicate structures.' },
                    { question: 'What types of construction projects do you handle?', answer: 'We handle a wide range of projects including roads, bridges, canals, dams, residential developments, and commercial infrastructure.' },
                    { question: 'Do you offer joint venture opportunities?', answer: 'Yes, we actively seek strategic partnerships for residential and commercial development projects. Contact us to discuss potential collaborations.' },
                    { question: 'What areas do you serve?', answer: 'We primarily serve Pune and surrounding regions, with capabilities to undertake projects across Maharashtra and beyond.' },
                ]);
            })
            .finally(() => setLoading(false));
    }, []);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq">
            <Hero
                title="FAQ"
                subtitle="Frequently Asked Questions"
                backgroundImage="/images/hero3.jpg"
            />

            <section className="section">
                <div className="container">
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>Loading FAQs...</div>
                    ) : (
                        <div className="faq-list">
                            {faqs.map((faq, index) => (
                                <div
                                    key={faq.id || index}
                                    className={`faq-item ${openIndex === index ? 'active' : ''}`}
                                >
                                    <button
                                        className="faq-question"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={openIndex === index}
                                    >
                                        <span>{faq.question}</span>
                                        <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
                                    </button>
                                    <div className={`faq-answer ${openIndex === index ? 'open' : ''}`}>
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default FAQ;
