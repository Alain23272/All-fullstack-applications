import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../login/Modal';
import '../../css/styles.css';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [initialView, setInitialView] = useState('login');

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const openModal = () => {
        setInitialView('login');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <header className="header">
            <h1 className="logo">Online Auction</h1>
            <div className="search-container">
                <input type="text" className="search-bar" placeholder="Search products..." />
                <button className="search-button">
                    <i className="fa fa-search"></i>
                </button>
            </div>
            <nav className={`nav-menu ${isOpen ? 'open' : ''}`}>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><a href="#" onClick={openModal}>Login</a></li>
                </ul>
            </nav>
            <button className="hamburger" onClick={toggleMenu}>
                <i className="fa fa-bars"></i>
            </button>
            <Modal show={showModal} onClose={closeModal} initialView={initialView} />
        </header>
    );
};

export default Header;