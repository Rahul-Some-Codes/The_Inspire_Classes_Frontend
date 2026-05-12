import React, { useState, useEffect } from 'react';
import { teacherService } from '../../api/teacherService';
import { toast } from 'react-hot-toast';
import './LiveClassManager.css'; // CSS File Import

const LiveClassManager = () => {
    const [formData, setFormData] = useState({
        lectureId: '',
        title: '',
        startTime: ''
    });
    const [liveClasses, setLiveClasses] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchMyLiveClasses = async () => {
        setLoading(true);
        try {
            const res = await teacherService.getScheduledLiveClasses();
            setLiveClasses(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Error fetching live classes:", err);
            toast.error("Classes load nahi ho payin!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyLiveClasses();
    }, []);

    const handleStartClass = async (id, meetingLink) => {
        const loader = toast.loading("Processing...");
        try {
            await teacherService.startLiveClass(id);
            toast.success("Class status updated!", { id: loader });
            if (meetingLink) {
                window.open(meetingLink, '_blank', 'noopener,noreferrer');
            }
            fetchMyLiveClasses();
        } catch (err) {
            toast.error("Failed to start class!", { id: loader });
        }
    };

    const handleEndClass = async (id) => {
        if (!window.confirm("Are you sure you want to end this class?")) return;
        const loader = toast.loading("Ending class...");
        try {
            await teacherService.endLiveClass(id);
            toast.success("Class ended successfully!", { id: loader });
            fetchMyLiveClasses();
        } catch (err) {
            toast.error("Failed to end class!", { id: loader });
        }
    };

    const handleDeleteClass = async (id) => {
        if (!window.confirm("Do you really want to delete this scheduled class?")) return;
        const loader = toast.loading("Deleting class...");
        try {
            await teacherService.deleteLiveClass(id);
            toast.success("Class deleted!", { id: loader });
            fetchMyLiveClasses();
        } catch (err) {
            toast.error("Could not delete class!", { id: loader });
        }
    };

    const handleSchedule = async (e) => {
        e.preventDefault();
        const loader = toast.loading("Scheduling...");
        try {
            await teacherService.scheduleLiveClass({
                ...formData,
                lectureId: parseInt(formData.lectureId)
            });
            toast.success("Meeting Scheduled!", { id: loader });
            setFormData({ lectureId: '', title: '', startTime: '' });
            fetchMyLiveClasses();
        } catch (err) {
            toast.error("Failed to schedule!", { id: loader });
        }
    };

    return (
        <div className="live-classes-container">
            {/* SCHEDULE FORM SECTION */}
            <div className="manager-card schedule-section">
                <h3 className="section-title">🔴 Schedule New Live Session</h3>
                <form onSubmit={handleSchedule} className="schedule-form">
                    <div className="form-group flex-1">
                        <label>Lecture ID</label>
                        <input 
                            type="number" 
                            required 
                            className="input-field"
                            value={formData.lectureId} 
                            onChange={e => setFormData({ ...formData, lectureId: e.target.value })} 
                        />
                    </div>
                    <div className="form-group flex-2">
                        <label>Class Topic</label>
                        <input 
                            type="text" 
                            required 
                            className="input-field"
                            value={formData.title} 
                            onChange={e => setFormData({ ...formData, title: e.target.value })} 
                        />
                    </div>
                    <div className="form-group flex-1-5">
                        <label>Date & Time</label>
                        <input 
                            type="datetime-local" 
                            required 
                            className="input-field"
                            value={formData.startTime} 
                            onChange={e => setFormData({ ...formData, startTime: e.target.value })} 
                        />
                    </div>
                    <button type="submit" className="btn-schedule">Schedule</button>
                </form>
            </div>

            {/* MY CLASSES LIST SECTION */}
            <div className="manager-card list-section">
                <h3 className="section-title list-title">📅 My Scheduled Classes</h3>

                {loading ? (
                    <p className="loading-text">Loading classes...</p>
                ) : liveClasses.length > 0 ? (
                    <div className="table-wrapper">
                        <table className="live-table">
                            <thead>
                                <tr>
                                    <th>Topic</th>
                                    <th>Schedule</th>
                                    <th>Status</th>
                                    <th className="text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {liveClasses.map((cls) => (
                                    <tr key={cls.id}>
                                        <td>
                                            <strong className="topic-name">{cls.title}</strong>
                                            <small className="lec-id-text">
                                                Lec ID: {cls.lecture?.id || cls.lectureId || cls.id || 'N/A'}
                                            </small>
                                        </td>
                                        <td>
                                            {cls.startTime ? new Date(cls.startTime).toLocaleString('en-IN', { 
                                                day: '2-digit', month: 'short', year: 'numeric', 
                                                hour: '2-digit', minute: '2-digit', hour12: true 
                                            }) : 'Not Set'}
                                        </td>
                                        <td>
                                            <span className={`status-badge status-${cls.status?.toLowerCase()}`}>
                                                {cls.status}
                                            </span>
                                        </td>
                                        <td className="action-cell">
                                            <div className="action-buttons">
                                                {cls.status !== 'ENDED' && (
                                                    <button
                                                        onClick={() => handleStartClass(cls.id, cls.meetingLink)}
                                                        className="btn-action btn-start"
                                                    >
                                                        {cls.status === 'LIVE' ? '▶ Re-Join Class' : 'Start'}
                                                    </button>
                                                )}

                                                {cls.status === 'LIVE' && (
                                                    <button
                                                        onClick={() => handleEndClass(cls.id)}
                                                        className="btn-action btn-end"
                                                    >
                                                        End
                                                    </button>
                                                )}

                                                {cls.status !== 'ENDED' && (
                                                    <button
                                                        onClick={() => handleDeleteClass(cls.id)}
                                                        className="btn-icon btn-delete"
                                                        title="Delete Class"
                                                    >
                                                        🗑️
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>No live classes scheduled yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LiveClassManager;