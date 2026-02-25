import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createEmployee, getEmployeeById, updateEmployee } from '../api';

function EmployeeForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        department: '',
        position: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isEditMode) {
            fetchEmployee();
        }
    }, [id]);

    const fetchEmployee = async () => {
        try {
            const response = await getEmployeeById(id);
            setEmployee(response.data);
        } catch (error) {
            console.error("Error fetching employee", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!employee.name.trim()) newErrors.name = 'Full Name is required';
        if (!employee.email.trim()) {
            newErrors.email = 'Email Address is required';
        } else if (!/\S+@\S+\.\S+/.test(employee.email)) {
            newErrors.email = 'Email Address is invalid';
        }
        if (!employee.department) newErrors.department = 'Department is required';
        if (!employee.position.trim()) newErrors.position = 'Position is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            if (isEditMode) {
                await updateEmployee(id, employee);
            } else {
                await createEmployee(employee);
            }
            navigate('/');
        } catch (error) {
            console.error("Error saving employee", error);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1>{isEditMode ? 'Edit Employee' : 'Add New Employee'}</h1>
                <p className="subtitle">
                    {isEditMode ? 'Update the details for this team member below.' : 'Fill in the information to add a new team member.'}
                </p>
            </div>

            <div className="form-container">
                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label className="form-label" htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className={`form-input ${errors.name ? 'input-error' : ''}`}
                            value={employee.name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Jane Doe"
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className={`form-input ${errors.email ? 'input-error' : ''}`}
                            value={employee.email}
                            onChange={handleChange}
                            required
                            placeholder="jane.doe@company.com"
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="department">Department</label>
                        <select
                            id="department"
                            name="department"
                            className={`form-input ${errors.department ? 'input-error' : ''}`}
                            value={employee.department}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select Department</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Design">Design</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                            <option value="HR">Human Resources</option>
                            <option value="Product">Product</option>
                        </select>
                        {errors.department && <span className="error-text">{errors.department}</span>}
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="position">Position</label>
                        <input
                            type="text"
                            id="position"
                            name="position"
                            className={`form-input ${errors.position ? 'input-error' : ''}`}
                            value={employee.position}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Senior Software Engineer"
                        />
                        {errors.position && <span className="error-text">{errors.position}</span>}
                    </div>

                    <div className="form-actions">
                        <Link to="/" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                            Cancel
                        </Link>
                        <button type="submit" className="btn btn-primary">
                            {isEditMode ? 'Save Changes' : 'Add Employee'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EmployeeForm;
