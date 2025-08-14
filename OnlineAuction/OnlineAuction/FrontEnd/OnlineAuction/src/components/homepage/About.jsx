import React, { useEffect } from 'react';
import '../../css/About.css';

const About = () => {
    useEffect(() => {
        // Add animation on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in').forEach((element) => {
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const features = [
        { icon: '🔒', title: 'Secure Bidding', description: 'Advanced encryption and security measures' },
        { icon: '⚡', title: 'Real-time Updates', description: 'Instant bid notifications and updates' },
        { icon: '🌟', title: 'Premium Service', description: 'Dedicated customer support 24/7' },
        { icon: '🤝', title: 'Trust & Safety', description: 'Verified sellers and secure payments' }
    ];

    return (
        <div className="about-container">
            <div className="about-hero fade-in">
                <h1>Revolutionizing Online Auctions</h1>
                <div className="hero-subtitle">Where Passion Meets Value</div>
            </div>

            <div className="features-grid fade-in">
                {features.map((feature, index) => (
                    <div key={index} className="feature-card">
                        <div className="feature-icon">{feature.icon}</div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>

            <div className="about-section fade-in">
                <div className="section-content">
                    <h2>Our Mission</h2>
                    <p>Empowering individuals and businesses through innovative auction solutions, creating a seamless bridge between buyers and sellers in the digital age.</p>
                </div>
            </div>

            <div className="about-section fade-in">
                <div className="section-content">
                    <h2>Our Vision</h2>
                    <p>To revolutionize the global auction landscape by leveraging cutting-edge technology and creating unparalleled user experiences.</p>
                </div>
            </div>

            <div className="team-section fade-in">
                <h2>Meet Our Visionaries</h2>
                <div className="team-grid">
                    <div className="team-member">
                        <div className="member-image">
                            <img src="/varshith.jpg" alt="Varshith" />
                            <div className="social-links">
                                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            </div>
                        </div>
                        <h3>Varshith</h3>
                        <p className="role">Team Lead</p>
                        <p className="specialty">Full Stack Expert</p>
                    </div>

                    <div className="team-member">
                        <div className="member-image">
                            <img src="/my.jpg" alt="Krishna Aditya" />
                            <div className="social-links">
                                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            </div>
                        </div>
                        <h3>Krishna Aditya</h3>
                        <p className="role">Frontend Developer</p>
                        <p className="specialty">UI/UX Specialist</p>
                    </div>

                    <div className="team-member">
                        <div className="member-image">
                            <img src="/muaaz.jpg" alt="Muaaz" />
                            <div className="social-links">
                                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                            </div>
                        </div>
                        <h3>Muaaz</h3>
                        <p className="role">Backend Developer</p>
                        <p className="specialty">System Architecture</p>
                    </div>
                </div>
            </div>

            <div className="contact-section fade-in">
                <h2>Get in Touch</h2>
                <div className="contact-cards">
                    <div className="contact-card">
                        <i className="fas fa-envelope"></i>
                        <h3>Email Us</h3>
                        <p>support@onlineauction.com</p>
                    </div>
                    <div className="contact-card">
                        <i className="fas fa-phone-alt"></i>
                        <h3>Call Us</h3>
                        <p>(123) 456-7890</p>
                    </div>
                    <div className="contact-card">
                        <i className="fas fa-map-marker-alt"></i>
                        <h3>Visit Us</h3>
                        <p>123 Auction St, Suite 100<br/>Innovation City, IC 12345</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;