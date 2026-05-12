import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8081/api/auth', // Backend port 8081 check kar lena
    headers: { 'Content-Type': 'application/json' }
});

export const authService = {
    // Registration Flow
    sendOtp: (email) => api.post('/send-otp', { email }),
    verifyOtpAndRegister: (data) => api.post('/verify-otp', data),

    // Login Flow
    login: (credentials) => api.post('/login', credentials),

    // Forgot Password Flow
    forgotPassword: (email) => api.post(`/password-forgot?email=${email}`), // RequestParam hai
    verifyResetOtp: (data) => api.post('/verify-resetotp', data)
};