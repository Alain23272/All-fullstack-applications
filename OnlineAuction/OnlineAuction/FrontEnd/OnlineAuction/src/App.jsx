import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/homepage/Header';
import Signup from './components/login/Signup';
import About from './components/homepage/About';
import HomePage from './components/homepage/HomePage'; // Assuming you have a HomePage component

const App = () => {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<About />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </Router>
    );
};

export default App;