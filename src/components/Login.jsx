import React, { useState } from 'react';

const Login = ({ handleLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        handleLogin(username, password);
    };

    return (
        <div className="login-container">
            <div className="login-header">
                <div className="company-logo">
                    <i className="fas fa-traffic-cone"></i>
                    <h2>Jindal Stainless Limited (JSL)</h2>
                </div>
                <h1>Vehicle Management System</h1>
                <p className="login-description">Track and manage all factory premises vehicle entries</p>
            </div>
            
            <form id="loginForm" className="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">
                        <i className="fas fa-user"></i> Username
                    </label>
                    <input type="text" id="username" placeholder="Enter any username" required value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password">
                        <i className="fas fa-lock"></i> Password
                    </label>
                    <input type="password" id="password" placeholder="Enter any password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                
                <button type="submit" className="btn-login">
                    <i className="fas fa-sign-in-alt"></i> Login to Dashboard
                </button>
                
                <div className="demo-credentials">
                    <p><i className="fas fa-info-circle"></i> Demo: Use any username/password</p>
                </div>
            </form>
            
            <div className="login-footer">
                <p>© 2024 Jindal Stainless Limited. For internal use only.</p>
            </div>
        </div>
    );
};

export default Login;