import React, { useEffect, useState } from 'react';
import { teacherService } from '../../api/teacherService';
import { toast } from 'react-hot-toast';
import AddLectureModal from './AddLectureModal';

const MyCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSectionId, setSelectedSectionId] = useState(null);
    const [newSectionName, setNewSectionName] = useState('');
    const [addingToCourse, setAddingToCourse] = useState(null);

    const fetchCourses = async () => {
        try {
            const res = await teacherService.getMyCourses();
            setCourses(res.data);
        } catch (err) {
            toast.error("Courses load nahi ho paye!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCourses(); }, []);

    const handleQuickAdd = async (courseId) => {
        if (!newSectionName.trim()) return toast.error("Section name is required!");
        
        const loader = toast.loading("Creating section...");
        try {
            const res = await teacherService.addSection(courseId, { name: newSectionName });
            toast.success("Section created!", { id: loader });
            
            // Nayi Section ID milte hi Modal trigger kar do
            const newId = res.data.id;
            setNewSectionName('');
            setAddingToCourse(null);
            
            await fetchCourses(); 
            setSelectedSectionId(newId); // 🔥 Auto-open Lecture Modal
        } catch (err) {
            toast.error("Failed to create section", { id: loader });
        }
    };

    if (loading) return <div className="loader">Loading...</div>;

    return (
        <div className="my-courses-container">
            <header className="content-header">
                <h3>📚 My Published Courses ({courses.length})</h3>
            </header>

            <div className="course-vertical-list">
                {courses.map(course => (
                    <div key={course.id} className="course-manage-card">
                        <div className="course-main-info">
                            <img src={`http://localhost:8081${course.tempUrl}`} className="course-thumb-sm" alt="" />
                            <div className="details">
                                <h4>{course.name}</h4>
                                <p>Price: <strong>₹{course.price}</strong></p>
                            </div>
                            
                            {/* 🔥 Check if section exists */}
                            {course.sections && course.sections.length > 0 ? (
                                <button className="btn-add" onClick={() => setSelectedSectionId(course.sections[0].id)}>
                                    + Add Lecture
                                </button>
                            ) : (
                                <button className="btn-add" onClick={() => setAddingToCourse(course.id)}>
                                    + Add Lecture
                                </button>
                            )}
                        </div>

                        {/* Quick Section Input (If no sections exist) */}
                        {addingToCourse === course.id && (
                            <div className="add-section-inline animate-fade-in" style={{background: '#f0f7ff', padding: '10px', borderRadius: '5px'}}>
                                <p style={{fontSize: '12px', margin: '0 0 5px 0', color: '#555'}}>Database needs a section first:</p>
                                <input 
                                    type="text" 
                                    placeholder="e.g., Introduction" 
                                    value={newSectionName}
                                    autoFocus
                                    onChange={(e) => setNewSectionName(e.target.value)}
                                />
                                <button className="btn-save" onClick={() => handleQuickAdd(course.id)}>Continue</button>
                                <button className="btn-text-only" onClick={() => setAddingToCourse(null)}>Cancel</button>
                            </div>
                        )}

                        <div className="course-structure">
                            {course.sections?.map(section => (
                                <div key={section.id} className="section-item">
                                    <div className="section-head">
                                        <span>📂 {section.name}</span>
                                        <button className="btn-add-lecture" onClick={() => setSelectedSectionId(section.id)}>
                                            + Add Lecture
                                        </button>
                                    </div>
                                    <ul className="lecture-list">
                                        {section.lectures?.map(lec => (
                                            <li key={lec.id} className="lecture-item">🎬 {lec.title}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {selectedSectionId && (
                <AddLectureModal 
                    sectionId={selectedSectionId}
                    onClose={() => setSelectedSectionId(null)}
                    onAdded={fetchCourses}
                />
            )}
        </div>
    );
};

export default MyCourses;