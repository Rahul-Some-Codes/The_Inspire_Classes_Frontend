import React, { useEffect, useState } from 'react';
import { adminService } from '../../api/adminService';
import { toast } from 'react-hot-toast';
import './UserManagement.css';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        fetchUsers();
    }, [page]);

    const fetchUsers = async () => {
        try {
            const res = await adminService.getUsers(page, 5);
            setUsers(res.data.content);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            toast.error("Users load nahi ho paye!");
        }
    };

    const handleRoleUpdate = async (userId, role) => {
        try {
            await adminService.updateUserRole(userId, role);
            toast.success(`User ab ${role} ban gaya hai!`);
            fetchUsers(); // Refresh list
        } catch (err) {
            toast.error("Role update fail ho gaya");
        }
    };

    const handleDelete = async (userId) => {
        if(window.confirm("Kya aap sach me user delete karna chahte hain?")) {
            try {
                await adminService.deleteUser(userId);
                toast.success("User deleted!");
                fetchUsers();
            } catch (err) {
                toast.error("Delete fail ho gaya");
            }
        }
    };

    return (
        <div className="user-mgmt">
            <h3>Registered Users</h3>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Current Roles</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.roles.map(r => r.name).join(', ')}</td>
                            <td>
                                <button onClick={() => handleRoleUpdate(user.id, 'TEACHER')}>Make Teacher</button>
                                <button className="btn-delete" onClick={() => handleDelete(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {/* Pagination Controls */}
            <div className="pagination">
                <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
                <span>Page {page + 1} of {totalPages}</span>
                <button disabled={page + 1 === totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
};

export default UserManagement;
