import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../api/authService';
import { toast, Toaster } from 'react-hot-toast';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [credentials, setCredentials] = useState({
        email: '',
        password: '',
        selectedRole: 'ROLE_STUDENT'
    });

    // Agar pehle se token hai toh seedha dashboard bhejo
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const role = localStorage.getItem('role');
            redirectUser(role);
        }
    }, []);

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    // Redirection Helper function
    const redirectUser = (role) => {
        if (role === 'ROLE_ADMIN') {
            navigate('/admin');
        } else if (role === 'ROLE_TEACHER') {
            navigate('/teacher');
        } else if (role === 'ROLE_STUDENT') {
            // Yahan student login ke baad marketplace/dashboard par jayega
            navigate('/courses');
        } else {
            // Default safe fallback
            navigate('/courses');
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await authService.login({
                email: credentials.email,
                password: credentials.password
            });

            // Backend se token aur (optional) role agar aa raha ho
            const token = response.data; // Maan lete hain backend sirf token bhej raha hai
            const role = credentials.selectedRole;

            // Storage setup
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);

            toast.success(`Success! Welcome to Inspire Classes 🚀`);

            setTimeout(() => {
                redirectUser(role);
            }, 1000);

        } catch (err) {
            console.error("Login Error:", err);
            const errorMessage = err.response?.data?.message || "Invalid Email or Password!";
            toast.error(errorMessage);
            setCredentials(prev => ({ ...prev, password: '' }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <Toaster position="top-center" reverseOrder={false} />
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Welcome Back! 👋</h2>
                    <p className="auth-subtitle">Login to your account to continue</p>
                </div>

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            className="auth-input"
                            value={credentials.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            className="auth-input"
                            value={credentials.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Login As</label>
                        <select
                            name="selectedRole"
                            className="auth-input select-input"
                            value={credentials.selectedRole}
                            onChange={handleChange}
                        >
                            <option value="ROLE_STUDENT">Student</option>
                            <option value="ROLE_TEACHER">Teacher</option>
                            <option value="ROLE_ADMIN">Admin</option>
                        </select>
                    </div>

                    <div className="auth-options">
                        <Link to="/forgot-password" title="Recover Password">
                            Forgot Password?
                        </Link>
                    </div>

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? (
                            <span className="loader-text">Logging in...</span>
                        ) : (
                            'Login Account'
                        )}
                    </button>
                </form>

                <p className="auth-footer">
                    New here? <Link to="/register" className="auth-link">Create an account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;