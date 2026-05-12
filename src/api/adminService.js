import axios from 'axios';

const API_URL = "http://localhost:8081/api/admin";

const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const adminService = {
    // 1. Profile
    getProfile: () => axios.get(`${API_URL}/profile`, getAuthHeaders()),
    
    updateProfileImage: (formData) => axios.post(`${API_URL}/profile-image`, formData, {
        headers: { 
            ...getAuthHeaders().headers,
            'Content-Type': 'multipart/form-data' 
        }
    }),

    // 2. User Management
    getUsers: (page = 0, size = 10) => 
        axios.get(`${API_URL}/users?page=${page}&size=${size}`, getAuthHeaders()),

    updateUserRole: (userId, role) => 
        axios.put(`${API_URL}/users/${userId}/role?role=${role}`, {}, getAuthHeaders()),

    removeTeacher: (userId) => 
        axios.put(`${API_URL}/users/${userId}/remove-teacher`, {}, getAuthHeaders()),

    deleteUser: (userId) => 
        axios.delete(`${API_URL}/users/${userId}`, getAuthHeaders()),

    // 3. Course Management
    getAllCourses: () => axios.get(`${API_URL}/courses`, getAuthHeaders()),

    deleteCourse: (courseId) => 
        axios.delete(`${API_URL}/course/${courseId}`, getAuthHeaders()),
};
