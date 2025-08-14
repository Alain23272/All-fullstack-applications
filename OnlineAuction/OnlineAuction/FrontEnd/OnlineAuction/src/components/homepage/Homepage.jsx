import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Banner from './Banner';
import HotAuctionCarousel from '../auction/HotAuctionCarousel';
import PopularCategories from '../auction/PopularCategories';
import ProductList from './ProductList';
import '../../css/styles.css';

const HomePage = () => {
    return (
        <div className="homepage">
            <Header />
            <main className="container-fluid main-content">
                <Banner/>
                <HotAuctionCarousel/>
                <PopularCategories />
                <ProductList/>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
