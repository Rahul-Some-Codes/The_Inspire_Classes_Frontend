import React, { useEffect, useState } from 'react';
import { studentService } from '../../api/studentService';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await studentService.getAllCourses();
            setCourses(res.data);
        } catch (err) {
            toast.error("Failed to load courses");
        } finally {
            setLoading(false);
        }
    };

    const handleBuy = async (courseId) => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.error("Please login to enroll");
            navigate('/login');
            return;
        }

        try {
            const { data: order } = await studentService.createOrder(courseId);
            
            const options = {
                key: "rzp_test_SNauETllUleKWJ", // 👈 Apni actual Razorpay Key yahan dalein
                amount: order.amount,
                currency: order.currency,
                name: "Inspire Classes",
                description: "Course Enrollment",
                order_id: order.id,
                handler: async (response) => {
                    const verifyData = {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature,
                        courseId: courseId
                    };
                    
                    try {
                        await studentService.verifyPayment(verifyData);
                        toast.success("Enrolled successfully! 🎉");
                        // Payment ke baad user ko uske dashboard ya player par bhej do
                        navigate(`/student/dashboard`);
                    } catch (error) {
                        toast.error("Payment verification failed");
                    }
                },
                theme: { color: "#4f46e5" }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            toast.error(err.response?.data || "Could not initiate payment");
        }
    };

    if (loading) return <div className="text-center py-20 font-semibold text-gray-500">Fetching Courses...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Ready to Start Learning?</h2>
            
            {courses.length === 0 ? (
                <div className="bg-blue-50 p-6 rounded-lg text-blue-800 text-center">
                    Abhi koi courses available nahi hain. Jaldi hi naye courses aayenge!
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map(course => (
                        <div key={course.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                            {/* Course Image */}
                            <div className="relative overflow-hidden">
                                <img 
                                    src={`http://localhost:8081${course.tempUrl}`} 
                                    alt={course.name} 
                                    className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-indigo-600 shadow-sm">
                                    ₹{course.price}
                                </div>
                            </div>

                            {/* Course Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                                    {course.name}
                                </h3>
                                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                    Level up your skills with this comprehensive course from Inspire Classes.
                                </p>
                                
                                <button 
                                    onClick={() => handleBuy(course.id)}
                                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-100"
                                >
                                    Enroll Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CourseList;