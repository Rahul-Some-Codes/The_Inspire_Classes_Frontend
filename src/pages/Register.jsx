import React, { useState } from 'react';
import { authService } from '../api/authService';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        otp: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authService.sendOtp(formData.email);
            toast.success("OTP sent! Please check your email.");
            setStep(2);
        } catch (err) {
            // BACKEND ERROR HANDLING (e.g., Email already registered)
            const errorData = err.response?.data;
            const errorMessage = typeof errorData === 'object' ? errorData.message : errorData;
            
            toast.error(errorMessage || "Failed to send OTP.");

            // Agar 400 error hai (Bad Request), toh email khali kar do
            if (err.response?.status === 400) {
                setFormData(prev => ({ ...prev, email: '' }));
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await authService.verifyOtpAndRegister(formData);
            toast.success(response.data || "Registration Successful! 🎉");
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            // OTP Verification Error Handling
            const errorData = err.response?.data;
            const errorMessage = typeof errorData === 'object' ? errorData.message : errorData;
            
            toast.error(errorMessage || "Invalid Details or OTP.");

            // Agar OTP galat hai, toh sirf OTP wala box khali karo
            setFormData(prev => ({ ...prev, otp: '' }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <Toaster position="top-right" reverseOrder={false} />
            <div className="auth-card">
                <h2 className="auth-title">InspireClasses 🎓</h2>
                
                <form className="auth-form" onSubmit={step === 1 ? handleSendOtp : handleRegister}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="auth-input"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={step === 2}
                        required
                    />

                    {step === 2 && (
                        <div className="slide-in">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                className="auth-input"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Create Password"
                                className="auth-input"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="text"
                                name="otp"
                                placeholder="6-Digit OTP"
                                className="auth-input"
                                style={{textAlign: 'center', letterSpacing: '5px', fontWeight: 'bold'}}
                                value={formData.otp}
                                onChange={handleChange}
                                maxLength="6"
                                required
                            />
                        </div>
                    )}

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Please wait...' : (step === 1 ? 'Get Verification OTP' : 'Verify & Register')}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <span className="auth-link" style={{cursor: 'pointer'}} onClick={() => navigate('/login')}>Login</span>
                </p>
            </div>
        </div>
    );
};

export default Register;
