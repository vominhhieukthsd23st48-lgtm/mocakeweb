import React, { useState, useEffect } from 'react';
import './FloatingActions.css';

const FloatingActions = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [showContactMenu, setShowContactMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.pageYOffset > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const toggleContactMenu = () => {
        setShowContactMenu(!showContactMenu);
    };

    return (
        <>
            {/* Scroll To Top Button - Bottom Left */}
            <div
                className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                title="Lên đầu trang"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z" />
                </svg>
            </div>

            {/* Contact Button Group - Bottom Right */}
            <div className="contact-widget">
                <div className={`contact-menu ${showContactMenu ? 'open' : ''}`}>
                    <a href="tel:0961279593" className="contact-item phone" title="Gọi điện">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                        </svg>
                        <span className="contact-label">0961.27.95.93</span>
                    </a>
                    <a href="https://zalo.me/0961279593" target="_blank" rel="noopener noreferrer" className="contact-item zalo" title="Chat Zalo">
                        <span className="zalo-icon">Z</span>
                        <span className="contact-label">Chat Zalo</span>
                    </a>
                </div>

                <div className="main-contact-btn" onClick={toggleContactMenu}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
                        {showContactMenu ? (
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                        ) : (
                            <path d="M8 1a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 6.095 2.755 7.73 3.997 8.583c.96.657 2.152 1.11 3.518 1.11.968 0 1.94-.14 2.607-.293.435.63.92 1.378 1.39 2.02.13.18.297.45.297.747 0 .548-.488.755-.664.755a.69.69 0 0 1-.453-.198c-.147-.13-.448-.485-.662-.733-.356-.412-.907-1.127-1.32-1.636-.532.18-1.07.265-1.57.265a7.1 7.1 0 0 1-3.692-1.07c-1.44-.925-2.715-2.68-2.607-4.22.106-1.536 1.32-2.906 3.016-3.414A9.2 9.2 0 0 1 8 0c4.324 0 8 3.5 8 7.5S12.324 15 8 15c-.246 0-.585-.015-.812-.032a7.1 7.1 0 0 1 .843.032c3.771 0 7-2.906 7-6.5S11.771 1 8 1z" />
                        )}
                    </svg>
                </div>
            </div>
        </>
    );
};

export default FloatingActions;
