import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/Signup.css';

const Signup = ({ switchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [showMessage, setShowMessage] = useState(false);
    const navigate = useNavigate();

    const handleSignupSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        // Add your signup logic here
        setShowMessage(true);
        setTimeout(() => {
            navigate('/'); // Redirect to home page on successful signup
        }, 2000); // Show the message for 2 seconds before redirecting
    };

    return (
        <div className="form-container">
            <div className="title">
                <span>Join us today!</span>
                <p>Sign up now to become a member.</p>
            </div>
            <form onSubmit={handleSignupSubmit} className="form">
                <div className="input-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Choose A Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input
                        type="password"
                        id="confirm-password"
                        placeholder="Re-Enter Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit" className="sign">Signup</button>
                <div className="social-message">
                    <div className="line"></div>
                    <p className="message">Or continue with</p>
                    <div className="line"></div>
                </div>
                <div className="social-icons">
                    <button className="icon">
                        <i className="fab fa-google"></i>
                    </button>
                    <button className="icon">
                        <i className="fab fa-facebook-f"></i>
                    </button>
                    <button className="icon">
                        <i className="fab fa-twitter"></i>
                    </button>
                </div>
                <span className="signup"> Already a member? <a href="#" onClick={switchToLogin}>Login Here</a></span>
            </form>
            {showMessage && <p className="message">Account created successfully!</p>}
        </div>
    );
};

export default Signup;