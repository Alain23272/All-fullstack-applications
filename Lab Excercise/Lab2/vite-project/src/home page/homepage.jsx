import React from 'react';
import { useNavigate } from 'react-router-dom';
import './homepage.css';

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">
      <div className="content-wrapper">
        <h1>Lab Exercises</h1>
        <p className="subtitle">Select an exercise to begin</p>
        <div className="button-grid">
          <button onClick={() => navigate('/ex2')}>Exercise 2</button>
          <button onClick={() => navigate('/ex3')}>Exercise 3</button>
          <button onClick={() => navigate('/ex4')}>Exercise 4</button>
          <button onClick={() => navigate('/ex5')}>Exercise 5</button>
          <button onClick={() => navigate('/ex6a')}>Exercise 6A</button>
          <button onClick={() => navigate('/ex6b')}>Exercise 6B</button>
          <button onClick={() => navigate('/ex9')}>Exercise 9</button>
          <button onClick={() => navigate('/ex12')}>Exercise 12</button>
        </div>
      </div>
    </div>
  );
};

export default Homepage;