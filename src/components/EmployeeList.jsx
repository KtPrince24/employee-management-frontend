import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEmployees, deleteEmployee } from '../api';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await getEmployees();
            setEmployees(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching employees", error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteEmployee(id);
            fetchEmployees();
        } catch (error) {
            console.error("Error deleting employee", error);
        }
    };

    const filteredEmployees = employees.filter(employee => {
        const searchLower = searchTerm.toLowerCase();
        return (
            employee.name.toLowerCase().includes(searchLower) ||
            employee.email.toLowerCase().includes(searchLower) ||
            employee.department.toLowerCase().includes(searchLower) ||
            employee.position.toLowerCase().includes(searchLower)
        );
    });

    if (loading) {
        return <div className="empty-state">Loading employees...</div>;
    }

    return (
        <div>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1>Team Directory</h1>
                    <p className="subtitle">Manage and view your team members across all departments.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search team members..."
                            className="form-input search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ minWidth: '250px', paddingLeft: '2.5rem' }}
                        />
                        <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                            🔍
                        </span>
                    </div>
                </div>
            </header>

            {filteredEmployees.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">👥</div>
                    <h3>{searchTerm ? 'No matching employees found' : 'No employees found'}</h3>
                    <p className="subtitle">
                        {searchTerm ? `Try adjusting your search for "${searchTerm}"` : 'Get started by adding a new team member.'}
                    </p>
                    {!searchTerm && <Link to="/add" className="btn btn-primary">Add Employee</Link>}
                </div>
            ) : (
                <div className="employee-grid">
                    {filteredEmployees.map(employee => (
                        <div key={employee.id} className="employee-card">
                            <div className="card-header">
                                <div>
                                    <h3 className="employee-name">{employee.name}</h3>
                                    <span className="employee-role">{employee.position}</span>
                                </div>
                            </div>

                            <div className="employee-details">
                                <div className="detail-item">
                                    <span>📧</span> {employee.email}
                                </div>
                                <div className="detail-item">
                                    <span>🏢</span> {employee.department}
                                </div>
                            </div>

                            <div className="card-actions">
                                <Link to={`/edit/${employee.id}`} className="btn btn-icon" title="Edit">
                                    ✏️
                                </Link>
                                <button onClick={() => handleDelete(employee.id)} className="btn btn-icon" style={{ color: 'var(--danger)' }} title="Delete">
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default EmployeeList;
