import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar'; 
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import AdminDashboard from './components/admin/AdminDashboard';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import CoursePlayer from './components/student/CoursePlayer';
import CourseMarketplace from './components/student/CourseMarketplace';
import StudentCourseDashboard from './components/student/StudentCourseDashboard';

const ProtectedRoute = ({ children, allowedRole }) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) return <Navigate to="/login" />;
    if (allowedRole && role !== allowedRole) return <Navigate to="/" />;

    return children;
};

function App() {
    return (
        <>
            <Navbar />
            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    
                    {/* Public Marketplace */}
                    <Route path="/courses" element={<CourseMarketplace   />} />

                    {/* Admin Only */}
                    <Route path="/admin/*" element={
                        <ProtectedRoute allowedRole="ROLE_ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    } />

                    {/* Teacher Only */}
                    <Route path="/teacher/*" element={
                        <ProtectedRoute allowedRole="ROLE_TEACHER">
                            <TeacherDashboard />
                        </ProtectedRoute>
                    } />

                    {/* Student Player Only */}
                    <Route path="/course-player/:courseId" element={
                        <ProtectedRoute allowedRole="ROLE_STUDENT">
                            <CoursePlayer />
                        </ProtectedRoute>
                    } />
                    <Route path="/student/course/:courseId" element={<StudentCourseDashboard />} />

                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </div>
        </>
    );
}

export default App;
