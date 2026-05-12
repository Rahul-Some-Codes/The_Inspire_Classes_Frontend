import axios from 'axios';

// ⚠️ DHAYAN DEN: Base URL ko 'http://localhost:8081' rakhein 
// taaki endpoints `/api/student/...` sahi se append hon
const API_URL = 'http://localhost:8081'; 

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor: Har API call ke saath token bhejne ke liye
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            // Bearer ke baad space ka dhyan rakhna
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: Global Error Handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Agar 401 (Unauthorized) ya 403 (Forbidden) aaye toh logout handle karein
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            console.error("Session expired or Access Denied");
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            // window.location.href = '/login'; 
        }
        return Promise.reject(error);
    }
);

export default api;
