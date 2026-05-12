import React, { useState } from 'react';
import { teacherService } from '../../api/teacherService';
import { toast } from 'react-hot-toast';

const CreateCourse = ({ onCreated }) => {
    const [course, setCourse] = useState({ name: '', description: '', price: '' });
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', course.name);
        formData.append('description', course.description);
        formData.append('price', course.price);
        formData.append('image', image);

        try {
            await teacherService.createCourse(formData);
            toast.success("Course Created! Ab isme sections add karein.");
            onCreated();
        } catch (err) { toast.error("Creation failed!"); }
    };

    return (
        <div className="card">
            <h3>Launch New Course</h3>
            <form onSubmit={handleSubmit} className="teacher-form">
                <input type="text" placeholder="Course Name" required onChange={e => setCourse({...course, name: e.target.value})} />
                <textarea placeholder="Description" required onChange={e => setCourse({...course, description: e.target.value})} />
                <input type="number" placeholder="Price (₹)" required onChange={e => setCourse({...course, price: e.target.value})} />
                <label>Thumbnail Image:</label>
                <input type="file" accept="image/*" required onChange={e => setImage(e.target.files[0])} />
                <button type="submit" className="btn-primary">Create Course</button>
            </form>
        </div>
    );
};

export default CreateCourse;
