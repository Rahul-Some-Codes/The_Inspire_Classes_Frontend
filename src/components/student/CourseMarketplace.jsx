import React, { useEffect, useState } from 'react';
import { studentService } from '../../api/studentService';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const CourseMarketplace = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        studentService.getAllCourses().then(res => setCourses(res.data));
    }, []);

    const handleMyCourseAccess = async (courseId) => {
        try {
            setLoading(true);
            await studentService.getFullContent(courseId);
            navigate(`/student/course/${courseId}`);
        } catch (err) {
            if (err.response?.status === 403 || err.response?.status === 401) {
                toast.error("❌ First of all, purchase this course!", {
                    duration: 4000,
                    style: { 
                        border: '1px solid #ff4b4b',
                        padding: '16px',
                        color: '#ff4b4b',
                        fontWeight: 'bold'
                    }
                });
            } else {
                toast.error("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleBuy = async (courseId) => {
        try {
            const { data: order } = await studentService.createOrder(courseId);
            const options = {
                key: "rzp_test_SNauETllUleKWJ", 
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
                    await studentService.verifyPayment(verifyData);
                    toast.success("Enrollment Successful! 🚀");
                    navigate(`/student/course/${courseId}`);
                },
                theme: { color: "#4f46e5" }
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            toast.error(err.response?.data || "Payment failed");
        }
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <Toaster position="top-center" />
            
            <div className="max-w-7xl mx-auto">
                <div className="mb-10 text-center">
                    <h2 className="text-4xl font-black text-gray-900 mb-2">My Learning Hub</h2>
                    <p className="text-gray-500">Explore premium courses and start your journey today.</p>
                    <div className="w-24 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
                </div>
                
                {/* 4 Columns Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map(course => (
                        <div key={course.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                            
                            {/* Course Image with Radius & Padding */}
                            <div className="p-3">
                                <img 
                                    className="h-48 w-full object-cover rounded-2xl shadow-inner" 
                                    src={`http://localhost:8081${course.tempUrl}`} 
                                    alt={course.name} 
                                />
                            </div>
                            
                            <div className="px-5 pb-6 flex flex-col flex-grow">
                                <h3 className="font-bold text-xl text-gray-800 leading-tight h-14 overflow-hidden mb-2">
                                    {course.name}
                                </h3>
                                
                                <div className="flex items-center mb-6">
                                    <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                        Best Seller
                                    </span>
                                </div>

                                <div className="mt-auto">
                                    <div className="flex items-baseline mb-4">
                                        <span className="text-2xl font-black text-gray-900">₹{course.price}</span>

                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-col gap-3">
                                        <button 
                                            onClick={() => handleBuy(course.id)}
                                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition shadow-md shadow-indigo-200"
                                        >
                                            Enroll Now
                                        </button>
                                        
                                        <button 
                                            onClick={() => handleMyCourseAccess(course.id)}
                                            disabled={loading}
                                            className="w-full bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 active:scale-95 transition shadow-md shadow-green-100 disabled:opacity-50"
                                        >
                                            {loading ? 'Checking...' : 'My Course'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CourseMarketplace;