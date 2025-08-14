import React from 'react';
import '../../css/PromoBanner.css';

const PromoBanner = ({ imageSrc, title, subtitle }) => {
    return (
        <div className="promo-banner">
            <img src={imageSrc} alt="Promo Banner" className="promo-banner-image" />
            <div className="promo-banner-text">
                <h2>{title}</h2>
                <p>{subtitle}</p>
            </div>
        </div>
    );
};

export default PromoBanner;