import React, { useState } from 'react';
import { authService } from '../api/authService';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Email, 2: OTP + New Password
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ email: '', otp: '', password: '' });

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authService.forgotPassword(data.email);
            toast.success("Reset OTP sent to your email!");
            setStep(2);
        } catch (err) {
            toast.error(err.response?.data || "User not found!");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authService.verifyResetOtp(data);
            toast.success("Password Reset Successful! Please Login.");
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            toast.error(err.response?.data || "Invalid OTP!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <Toaster position="top-right" />
            <div className="auth-card">
                <h2 className="auth-title">Reset Password 🔑</h2>
                <form className="auth-form" onSubmit={step === 1 ? handleSendOtp : handleResetPassword}>
                    <input 
                        type="email" placeholder="Enter Registered Email" className="auth-input"
                        value={data.email} disabled={step === 2}
                        onChange={(e) => setData({...data, email: e.target.value})} required 
                    />
                    
                    {step === 2 && (
                        <>
                            <input 
                                type="text" placeholder="Enter 6-digit OTP" className="auth-input"
                                onChange={(e) => setData({...data, otp: e.target.value})} required 
                            />
                            <input 
                                type="password" placeholder="Enter New Password" className="auth-input"
                                onChange={(e) => setData({...data, password: e.target.value})} required 
                            />
                        </>
                    )}

                    <button type="submit" className="auth-button" disabled={loading}>
                        {loading ? 'Processing...' : (step === 1 ? 'Send OTP' : 'Update Password')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;