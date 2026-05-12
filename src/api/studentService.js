import api from './axiosConfig';

export const studentService = {
    // 1. Marketplace: Saare courses fetch karne ke liye
    getAllCourses: () => api.get('/api/student/courses'),
    
    // 2. Course Details: Kisi specific course ki detail ke liye (Marketplace view)
    getCourseById: (id) => api.get(`/api/student/courses/${id}`),

    // 3. Course Player: Enrolled content fetch karne ke liye
    // Path fixed to match your Controller's @GetMapping("/my-courses/{courseId}/full-content")
    getFullContent: (courseId) => api.get(`/api/student/my-courses/${courseId}/full-content`),

    // 4. Razorpay: Order create karne ke liye
    createOrder: (courseId) => api.post(`/api/student/create-order/${courseId}`),
    
    // 5. Razorpay: Payment verification
    verifyPayment: (paymentData) => api.post('/api/student/verify-payment', paymentData),

    // 6. Profile: Student ki details get karne ke liye
    getProfile: () => api.get('/api/student/profile'),

    // 7. Profile: Image update karne ke liye (Multipart form data)
    updateProfileImage: (formData) => api.post('/api/student/profile-image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),
};