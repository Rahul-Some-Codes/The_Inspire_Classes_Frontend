import React, { useState } from 'react';
import { teacherService } from '../../api/teacherService';
import { toast } from 'react-hot-toast';

const AddLectureModal = ({ sectionId, onClose, onAdded }) => {
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState(''); // Required in MySQL

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return toast.error("Title is required!");

        setLoading(true);
        const formData = new FormData();
        formData.append('title', title); // Maps to 'title' column
        formData.append('duration', "00:00"); // Default value

        try {
            await teacherService.addLecture(sectionId, formData);
            toast.success("Lecture saved to Database!");
            onAdded(); 
            onClose(); 
        } catch (err) {
            toast.error("Database save failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>📽️ Add New Lecture</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Lecture Title <span style={{color:'red'}}>*</span></label>
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder="Enter title (NOT NULL)" 
                            required 
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                        />
                    </div>
                    <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : "Save Lecture"}
                        </button>
                        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddLectureModal;