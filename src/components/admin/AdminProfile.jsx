import React, { useState } from 'react';
import { adminService } from '../../api/adminService';
import { toast } from 'react-hot-toast';
import './AdminProfile.css';

const AdminProfile = ({ admin, setAdmin }) => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };

    const handleUpload = async () => {
        if (!file) return toast.error("Please select a file first");
        
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await adminService.updateProfileImage(formData);
            // Backend se jo URL aayega usse admin state update karenge
            setAdmin({ ...admin, profileImageUrl: res.data });
            setPreview(null);
            toast.success("Profile Image Updated!");
        } catch (err) {
            toast.error("Upload failed!");
        }
    };

    if (!admin) return <div className="loader">Loading...</div>;

    return (
        <div className="profile-section">
            <h2>Account Settings</h2>
            <div className="profile-edit-card">
                <div className="image-edit-container">
                    <img 
                        src={preview || (admin.profileImageUrl ? `http://localhost:8081${admin.profileImageUrl}` : "https://via.placeholder.com/150")} 
                        className="large-profile-img" alt="Admin" 
                    />
                    <input type="file" id="profilePic" hidden onChange={handleFileChange} />
                    <label htmlFor="profilePic" className="btn-secondary">Choose New Photo</label>
                    {file && <button className="btn-primary" onClick={handleUpload}>Save Changes</button>}
                </div>
                
                <div className="admin-info">
                    <div className="info-group">
                        <label>Full Name</label>
                        <input type="text" value={admin.name} disabled />
                    </div>
                    <div className="info-group">
                        <label>Email Address</label>
                        <input type="text" value={admin.email} disabled />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;