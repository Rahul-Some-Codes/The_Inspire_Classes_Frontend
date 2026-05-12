import React, { useState } from 'react';
import CreateCourse from './CreateCourse';
import LiveClassManager from './LiveClassManager';
import './Teacher.css';
import MyCourses from './MyCourses';

const TeacherDashboard = () => {
    const [activeTab, setActiveTab] = useState('my-courses');

    return (
        <div className="teacher-container">
            <div className="teacher-sidebar">
                <h2 className="sidebar-title">Teacher Panel</h2>
                <ul>
                    <li className={activeTab === 'my-courses' ? 'active' : ''} onClick={() => setActiveTab('my-courses')}>📚 My Courses</li>
                    <li className={activeTab === 'create' ? 'active' : ''} onClick={() => setActiveTab('create')}>➕ Create Course</li>
                    <li className={activeTab === 'live' ? 'active' : ''} onClick={() => setActiveTab('live')}>🔴 Live Classes</li>
                </ul>
            </div>
            <div className="teacher-content">
                {activeTab === 'my-courses' && <MyCourses />}
                {activeTab === 'create' && <CreateCourse onCreated={() => setActiveTab('my-courses')} />}
                {activeTab === 'live' && <LiveClassManager />}
            </div>
        </div>
    );
};

export default TeacherDashboard;
