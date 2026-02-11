import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ImageGallery from '../components/ImageGallery';
import { getProjects } from '../api/projects';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getProjects()
            .then((data) => {
                setProjects(data.map((p) => ({ title: p.title, src: p.imageUrl })));
            })
            .catch(() => {
                // Fallback to static data if fetch fails
                setProjects([
                    { title: 'Roadway Formation', src: '/images/work1.jpg' },
                    { title: 'Sub-grade Preparation', src: '/images/work10.jpg' },
                    { title: 'Quarry Operations', src: '/images/work12.jpg' },
                    { title: 'Canal Works', src: '/images/work13.jpg' },
                    { title: 'Bridge Construction', src: '/images/work14.jpg' },
                    { title: 'Dam Projects', src: '/images/work15.jpg' },
                    { title: 'Hard Rock Excavation', src: '/images/work18.jpg' },
                    { title: 'Controlled Blasting', src: '/images/work52.jpg' },
                    { title: 'Rock Fragmentation', src: '/images/work59.jpg' },
                ]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="projects">
            <Hero
                title="PROJECTS"
                subtitle="Our Portfolio of Excellence"
                backgroundImage="/images/hero2.jpg"
            />

            <section className="section">
                <div className="container">
                    <p className="projects-intro">
                        Explore our diverse portfolio of infrastructure projects. From roadway formations
                        to complex dam constructions, we bring expertise and innovation to every project.
                    </p>
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>Loading projects...</div>
                    ) : (
                        <ImageGallery images={projects} />
                    )}
                </div>
            </section>
        </div>
    );
};

export default Projects;
