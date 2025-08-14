import React from 'react';

const Homepage = () => {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Welcome to the Homepage</h1>
            <p>This is a sample homepage for your application.</p>
            <button onClick={() => alert('Button Clicked!')}>Click Me</button>
        </div>
    );
};

export default Homepage;