import React, { useState, useEffect } from 'react';
import '../../css/ProductCard.css';

const ProductCard = ({ product }) => {
    const [timeLeft, setTimeLeft] = useState(product.timeLeft);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-content">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <p className="product-price">Current Bid: {product.price}</p>
                <p className="product-timer">
                    <i className="fa fa-clock"></i> {formatTime(timeLeft)}
                </p>

            <div className="social-share">
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${window.location.href}`} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-twitter"></i>
                </a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}`} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-linkedin-in"></i>
                </a>
                <a href={`https://www.instagram.com/?url=${window.location.href}`} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-instagram"></i>
                </a>
                <a href={`https://www.reddit.com/submit?url=${window.location.href}`} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-reddit-alien"></i>
                </a>
            </div>
            </div>
        </div>
    );
};

export default ProductCard;