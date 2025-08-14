import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../css/HotAuctionCarousel.css';

const HotAuctionCarousel = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const products = [
        { id: 1, name: 'Product 1', price: '$10', image: '/homepage/pokemon_trading.jpg', description: 'Description of product 1' },
        { id: 2, name: 'Product 2', price: '$20', image: '/homepage/sneakers.jpg', description: 'Description of product 2' },
        
        // Add more products here if needed
    ];

    return (
        <div className="hot-auction-carousel">
        <Slider {...settings}>
            {products.map(product => (
                <div key={product.id} className="carousel-item">
                    <img src={product.image} alt={product.name} className="carousel-image" />
                </div>
            ))}
        </Slider>
    </div>
    );
};

export default HotAuctionCarousel;
