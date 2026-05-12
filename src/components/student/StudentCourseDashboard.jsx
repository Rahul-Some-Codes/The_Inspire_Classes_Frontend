import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { studentService } from '../../api/studentService';
import { toast, Toaster } from 'react-hot-toast';

const StudentCourseDashboard = () => {
    const { courseId } = useParams();
    const [courseContent, setCourseContent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const res = await studentService.getFullContent(courseId);
                setCourseContent(res.data);
            } catch (err) {
                toast.error("Content load nahi ho paya!");
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, [courseId]);

    if (loading) return <div className="p-10 text-center font-bold text-indigo-600">Loading Dashboard...</div>;

    const allLiveClasses = courseContent?.sections?.flatMap(section => 
        section.lectures.flatMap(lecture => 
            lecture.liveClasses.map(lc => ({ ...lc, lectureId: lecture.id }))
        )
    ) || [];

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <Toaster position="top-center" />
            
            <div className="max-w-6xl mx-auto">
                {/* Section 1: Course Header Details */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-100">
                            📖
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-gray-900">{courseContent?.courseName}</h2>
                            <p className="text-gray-500 text-sm font-medium">Course ID: <span className="text-indigo-600">{courseContent?.courseId}</span></p>
                        </div>
                    </div>
                    <div className="hidden md:block text-right">
                        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Sessions</p>
                        <p className="text-xl font-black text-gray-800">{allLiveClasses.length}</p>
                    </div>
                </div>

                {/* Section 2: My Scheduled Classes */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center gap-2">
                        <span className="text-xl">📅</span>
                        <h3 className="text-lg font-bold text-gray-800">My Scheduled Classes</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Topic & Lecture ID</th>
                                    <th className="px-6 py-4 font-bold">Schedule</th>
                                    <th className="px-6 py-4 font-bold">Status</th>
                                    <th className="px-6 py-4 font-bold text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {allLiveClasses.length > 0 ? allLiveClasses.map((cls) => (
                                    <tr key={cls.id} className="hover:bg-gray-50/80 transition-all">
                                        <td className="px-6 py-4 font-medium">
                                            <div className="font-bold text-gray-800 text-base">{cls.title}</div>
                                            <div className="inline-block mt-1 bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] font-bold">
                                                ID: {cls.lectureId}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            <div className="font-semibold">
                                                {new Date(cls.startTime).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </div>
                                            <div className="text-xs text-gray-400">
                                                {new Date(cls.startTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                                cls.status === 'LIVE' 
                                                ? 'bg-red-100 text-red-600 animate-pulse border border-red-200' 
                                                : cls.status === 'ENDED' 
                                                ? 'bg-gray-100 text-gray-400' 
                                                : 'bg-blue-50 text-blue-600 border border-blue-100'
                                            }`}>
                                                {cls.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {cls.status === 'ENDED' ? (
                                                <span className="text-xs text-gray-400 font-bold italic opacity-60 italic">Class Finished</span>
                                            ) : (
                                                <button 
                                                    onClick={() => {
                                                        if (cls.meetingLink) {
                                                            window.open(cls.meetingLink, '_blank');
                                                        } else {
                                                            toast.error("Link abhi generate nahi hua hai!");
                                                        }
                                                    }}
                                                    className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all active:scale-95 shadow-lg ${
                                                        cls.status === 'LIVE'
                                                        ? 'bg-green-500 text-white hover:bg-green-600 shadow-green-100'
                                                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
                                                    }`}
                                                >
                                                    {cls.status === 'LIVE' ? '▶ Join Now' : '🚀 Start Class'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center">
                                            <p className="text-gray-400 font-medium">No live classes found for this course.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentCourseDashboard;