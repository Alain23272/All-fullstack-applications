import React from 'react';
import '../../css/PopularCategories.css';

const categories = [
    { id: 1, name: 'Luxury Sneakers', image: '/popularcategories/PopularDestination_Sneakers.jpg' },
    { id: 2, name: 'Refurbished Tech', image: '/popularcategories/Refurbished.jpg' },
    { id: 3, name: 'Trading Cards', image: '/popularcategories/Cards.jpg' },
    { id: 4, name: 'Pre-loved Luxury', image: '/popularcategories/PreLoved.jpg' },
    { id: 5, name: 'Toys', image: '/popularcategories/Toys.jpg' },
    { id: 6, name: 'Smart Phones', image: '/popularcategories/smartphones.jpeg' },
    { id: 7, name: 'Laptops', image: '/popularcategories/laptops.jpeg' },
    // Add more categories as needed

];

const PopularCategories = () => {
    return (
        <div className="popular-categories">
            <h2>Explore Popular Categories</h2>
            <div className="categories-container">
                {categories.map(category => (
                    <div key={category.id} className="category-card">
                        <img src={category.image} alt={category.name} className="category-image" />
                        <div className="category-name">{category.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PopularCategories;
