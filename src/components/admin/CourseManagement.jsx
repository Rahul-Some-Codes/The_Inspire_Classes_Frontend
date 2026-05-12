import React, { useEffect, useState } from 'react';
import { adminService } from '../../api/adminService';
import { toast } from 'react-hot-toast';


const CourseManagement = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => { fetchAllCourses(); }, []);

    const fetchAllCourses = async () => {
        try {
            const res = await adminService.getAllCourses();
            setCourses(res.data);
        } catch (err) { toast.error("Courses load nahi huye!"); }
    };

    const handleDelete = async (id) => {
        if(window.confirm("Poora course aur uski files delete ho jayengi. Sure?")) {
            try {
                await adminService.deleteCourse(id);
                toast.success("Course deleted successfully!");
                fetchAllCourses();
            } catch (err) { toast.error("Delete failed!"); }
        }
    };

    return (
        <div className="course-mgmt">
            <h3>Manage All Courses</h3>
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Course Name</th>
                        <th>Teacher</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map(course => (
                        <tr key={course.id}>
                            <td><img src={`http://localhost:8081${course.tempUrl}`} width="50" alt="course" /></td>
                            <td>{course.name}</td>
                            <td>{course.teacherName}</td>
                            <td>₹{course.price}</td>
                            <td>
                                <button className="btn-delete" onClick={() => handleDelete(course.id)}>Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CourseManagement;
