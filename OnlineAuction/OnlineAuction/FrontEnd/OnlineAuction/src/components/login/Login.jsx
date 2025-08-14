import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/Login.css';

const Login = ({ switchToSignup }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Add your login logic here
        if (username === 'user' && password === 'password') {
            navigate('/'); // Redirect to home page on successful login
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="form-container">
            <p className="title">Login</p>
            <form className="form" onSubmit={handleLogin}>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        name="username"
                        id="username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <div className="forgot">
                        <a href="#">Forgot Password?</a>
                    </div>
                </div>
                {error && <p className="error">{error}</p>}
                <button className="sign">Sign in</button>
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
                <span className="signup"> New here? <a href="#" onClick={switchToSignup}>Signup Now</a></span>
            </form>
        </div>
    );
};

export default Login;