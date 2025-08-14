import React from 'react';
import ProductCard from './ProductCard';
import '../../css/ProductList.css';

const ProductList = () => {
    const products = [
        { id: 1, name: 'Luxury Watches', price: '$10', image: '/image1.jpg', description: 'Timeless, elegant, luxury.', timeLeft: 3600 },
        { id: 2, name: 'Luxury Branded Bags', price: '$20', image: '/image2.jpg', description: 'Description of product 2', timeLeft: 7200 },
        { id: 3, name: 'Dazzling Jewellery', price: '$30', image: '/image3.jpg', description: 'Description of product 3', timeLeft: 10800 },
        { id: 3, name: 'Dazzling Jewellery', price: '$30', image: '/image3.jpg', description: 'Description of product 3', timeLeft: 10800 },
        // Add more products here if needed
    ];

    return (
        <div className="product-list">
            <div className="product-container">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;