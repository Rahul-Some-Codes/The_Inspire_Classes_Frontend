import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:8081/api/teacher",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const teacherService = {
    getProfile: () => api.get('/profile'),
    
    updateProfileImage: (formData) => api.post('/profile-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),

    getMyCourses: () => api.get('/my-courses'),
    
    createCourse: (formData) => api.post('/courses', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),

    addSection: (courseId, sectionData) => 
        api.post(`/course/${courseId}/section`, sectionData),

    addLecture: (sectionId, formData) => 
        api.post(`/section/${sectionId}/lecture`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }),

    // --- LIVE CLASS LOGIC ---

    // 1. Zoom Live Class Scheduling (Ye POST method Controller mein hai)
    scheduleLiveClass: (data) => api.post('/live-class/schedule', data),
    
    // 2. Scheduled Classes Fetch (Bhai, backend mein iska GET method hona zaruri hai)
    // Agar backend nahi badalna, toh ensure karo backend mein @GetMapping("/live-classes") ho.
    getScheduledLiveClasses: () => api.get('/live-classes'), 
    
    startLiveClass: (id) => api.put(`/live-class/${id}/start`),
    
    endLiveClass: (id, recordingUrl) => {
        const url = recordingUrl ? `/live-class/${id}/end?recordingUrl=${recordingUrl}` : `/live-class/${id}/end`;
        return api.put(url);
    }
};