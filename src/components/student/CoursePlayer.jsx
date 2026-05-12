import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { studentService } from '../../api/studentService';
import './Student.css';

const CoursePlayer = () => {
    const { courseId } = useParams();
    const [content, setContent] = useState(null);
    const [currentVideo, setCurrentVideo] = useState("");
    const [selectedLecture, setSelectedLecture] = useState(null);

    useEffect(() => {
        studentService.getFullContent(courseId).then(res => {
            setContent(res.data);
            if (res.data.sections[0]?.lectures[0]) {
                const firstLecture = res.data.sections[0].lectures[0];
                setSelectedLecture(firstLecture);
                setCurrentVideo(firstLecture.videoUrl);
            }
        });
    }, [courseId]);

    const handleLectureClick = (lecture) => {
        setSelectedLecture(lecture);
        setCurrentVideo(lecture.videoUrl);
    };

    if (!content) return <div className="loading">Loading Course Content...</div>;

    return (
        <div className="player-container">
            {/* Left Side: Video Player */}
            <div className="video-section">
                {currentVideo ? (
                    <video 
                        key={currentVideo} 
                        src={`http://localhost:8081${currentVideo}`} 
                        controls 
                        className="main-video"
                    />
                ) : (
                    <div className="no-video">
                        <p>No recording available for this lecture yet.</p>
                    </div>
                )}
                
                <div className="video-info">
                    <h2>{selectedLecture?.title}</h2>
                    
                    {/* --- LIVE CLASS SECTION --- */}
                    {selectedLecture?.liveClasses && selectedLecture.liveClasses.length > 0 && (
                        <div className="live-status-container">
                            {selectedLecture.liveClasses.map(lc => (
                                <div key={lc.id} className={`live-card ${lc.status.toLowerCase()}`}>
                                    {lc.status === 'LIVE' ? (
                                        <div className="live-now">
                                            <span className="pulse-dot"></span>
                                            <p>Class is LIVE Now!</p>
                                            <button 
                                                className="btn-join" 
                                                onClick={() => window.open(lc.meetingLink, '_blank')}
                                            >
                                                Join Meeting (Zoom)
                                            </button>
                                        </div>
                                    ) : lc.status === 'SCHEDULED' ? (
                                        <p className="scheduled">📅 Next Live: {new Date(lc.startTime).toLocaleString()}</p>
                                    ) : (
                                        <p className="ended">✅ Live session ended.</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Right Side: Curriculum Sidebar */}
            <div className="curriculum-sidebar">
                <h3 className="sidebar-header">{content.courseName}</h3>
                {content.sections.map(section => (
                    <div key={section.id} className="section-group">
                        <h4 className="section-title">{section.title}</h4>
                        {section.lectures.map(lecture => (
                            <div 
                                key={lecture.id} 
                                className={`lecture-item ${selectedLecture?.id === lecture.id ? 'active' : ''}`}
                                onClick={() => handleLectureClick(lecture)}
                            >
                                <div className="lecture-meta">
                                    <span>{lecture.videoUrl ? '▶️' : '📄'} {lecture.title}</span>
                                    <small>{lecture.duration}</small>
                                </div>
                                {lecture.notesPdfUrl && (
                                    <a 
                                        href={`http://localhost:8081${lecture.notesPdfUrl}`} 
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="notes-link"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Notes
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoursePlayer;