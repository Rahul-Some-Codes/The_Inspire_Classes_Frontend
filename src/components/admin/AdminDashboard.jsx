import React, { useState, useEffect } from 'react';
import UserManagement from './UserManagement';
import CourseManagement from './CourseManagement';
import AdminProfile from './AdminProfile';
import { adminService } from '../../api/adminService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaUserCircle, FaSignOutAlt, FaUsers, FaBook, FaUserAlt } from 'react-icons/fa';
import './Admin.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');
    const [admin, setAdmin] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Dashboard load hote hi admin profile fetch karo photo ke liye
        adminService.getProfile().then(res => setAdmin(res.data)).catch(() => toast.error("Session Expired"));
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        toast.success("Logged out successfully");
        navigate('/login');
    };

    return (
        <div className="admin-container">
            {/* Top Header - Yahan Profile Photo aayegi */}
            <header className="admin-header">
                <div className="header-left">
                    <h2>Inspire Admin Panel</h2>
                </div>
                <div className="header-right">
                    <div className="admin-profile-trigger" onClick={() => setShowDropdown(!showDropdown)}>
                        <span>{admin?.name || 'Admin'}</span>
                        <img 
                            src={admin?.profileImageUrl ? `http://localhost:8081${admin.profileImageUrl}` : "https://via.placeholder.com/40"} 
                            alt="Admin" 
                            className="top-nav-img"
                        />
                        {showDropdown && (
                            <div className="profile-dropdown">
                                <li onClick={() => {setActiveTab('profile'); setShowDropdown(false);}}><FaUserAlt /> Update Profile</li>
                                <li onClick={handleLogout} className="logout-li"><FaSignOutAlt /> Logout</li>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="admin-main-layout">
                {/* Sidebar */}
                <div className="admin-sidebar">
                    <ul>
                        <li className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
                            <FaUsers /> <span>Users</span>
                        </li>
                        <li className={activeTab === 'courses' ? 'active' : ''} onClick={() => setActiveTab('courses')}>
                            <FaBook /> <span>Courses</span>
                        </li>
                        <li className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
                            <FaUserAlt /> <span>Settings</span>
                        </li>
                    </ul>
                </div>

                {/* Main Content Area */}
                <div className="admin-content">
                    {activeTab === 'users' && <UserManagement />}
                    {activeTab === 'courses' && <CourseManagement />}
                    {activeTab === 'profile' && <AdminProfile admin={admin} setAdmin={setAdmin} />}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;