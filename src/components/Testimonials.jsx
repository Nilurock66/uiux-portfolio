import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            quote: "Nilesh is a visionary designer who perfectly balances aesthetics with usability. His dark mode designs are simply stunning.",
            author: "Sarah Jenkins",
            role: "Product Manager @ TechFlow"
        },
        {
            id: 2,
            quote: "Working with Nilesh was a breeze. He understood our brand identity immediately and elevated it to a new level.",
            author: "David Chen",
            role: "Founder @ StartUp Inc"
        },
        {
            id: 3,
            quote: "The attention to detail in the UI interactions is what sets Nilesh apart. Highly recommended for premium web projects.",
            author: "Elena Rodriguez",
            role: "Creative Director"
        }
    ];

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="reveal testimonials-container">
                <div className="testimonials-header">
                    <div className="testimonials-icon-box">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </div>
                    <div className="testimonials-header-text">
                        <h2>What People Say</h2>
                        <p>Kind words from colleagues and collaborators</p>
                    </div>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <div key={item.id} className={`testimonial-card stagger-delay-${(index % 3) + 1}`}>
                            {/* SVG quote icon */}
                            <div className="testimonial-quote-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.1">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                                </svg>
                            </div>
                            <p className="testimonial-quote">"{item.quote}"</p>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">
                                    {item.author.charAt(0)}
                                </div>
                                <div className="testimonial-author-info">
                                    <span className="testimonial-name">{item.author}</span>
                                    <span className="testimonial-role">{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .testimonials-section {
                    display: flex;
                    justify-content: center;
                    background-color: var(--bg-color);
                }

                .testimonials-container {
                    max-width: 1400px;
                    width: 100%;
                    background: rgba(26, 26, 26, 0.35);
                    border: 1px solid rgba(255, 255, 255, 0.04);
                    border-top: 1px solid rgba(255, 255, 255, 0.07);
                    border-radius: var(--radius-xl);
                    padding: 4rem 3rem;
                }

                body.light-theme .testimonials-container {
                    background: rgba(0, 0, 0, 0.02);
                    border-color: rgba(0, 0, 0, 0.06);
                    border-top-color: rgba(0, 0, 0, 0.08);
                }

                .testimonials-header {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    margin-bottom: 3.5rem;
                }

                .testimonials-icon-box {
                    width: 52px;
                    height: 52px;
                    background: rgba(99, 102, 241, 0.08);
                    border: 1px solid rgba(99, 102, 241, 0.15);
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--accent-color);
                    flex-shrink: 0;
                }

                .testimonials-header-text h2 {
                    font-family: var(--font-heading);
                    font-size: 2rem;
                    font-weight: 800;
                    color: var(--header-text);
                    margin: 0 0 0.3rem 0;
                }

                .testimonials-header-text p {
                    font-size: 0.95rem;
                    color: var(--text-muted);
                    margin: 0;
                }

                .testimonials-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 1.5rem;
                }

                .testimonial-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 2.5rem;
                    border-radius: var(--radius-lg);
                    display: flex;
                    flex-direction: column;
                    position: relative;
                    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                    cursor: default;
                }

                body.light-theme .testimonial-card {
                    background: rgba(0, 0, 0, 0.02);
                    border-color: var(--card-border);
                }

                .testimonial-card:hover {
                    transform: translateY(-4px);
                    border-color: rgba(99, 102, 241, 0.15);
                    border-top-color: rgba(99, 102, 241, 0.25);
                    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
                }

                .testimonial-quote-icon {
                    color: var(--accent-color);
                    margin-bottom: 1rem;
                }

                .testimonial-quote {
                    font-size: 1.05rem;
                    color: var(--text-main);
                    margin-bottom: 2rem;
                    line-height: 1.7;
                    font-style: italic;
                    opacity: 0.85;
                    flex: 1;
                }

                .testimonial-author {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                }

                body.light-theme .testimonial-author {
                    border-top-color: var(--card-border);
                }

                .testimonial-avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: rgba(99, 102, 241, 0.12);
                    border: 1px solid rgba(99, 102, 241, 0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--accent-color);
                    font-family: var(--font-heading);
                    font-weight: 700;
                    font-size: 0.95rem;
                    flex-shrink: 0;
                }

                .testimonial-author-info {
                    display: flex;
                    flex-direction: column;
                }

                .testimonial-name {
                    color: var(--header-text);
                    font-weight: 600;
                    font-size: 0.95rem;
                }

                .testimonial-role {
                    font-size: 0.8rem;
                    color: var(--text-muted);
                    margin-top: 0.1rem;
                }

                @media (max-width: 768px) {
                    .testimonials-container {
                        padding: 2.5rem 1.5rem;
                        border-radius: 20px;
                    }
                    .testimonial-card {
                        padding: 1.75rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
