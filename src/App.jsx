import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <header className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-brand">
              Employee Dashboard
            </Link>
            <nav className="nav-links">
              <Link to="/" className="nav-link">Team Members</Link>
              <Link to="/add" className="btn-primary" style={{ textDecoration: 'none' }}>+ Add Employee</Link>
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/add" element={<EmployeeForm />} />
            <Route path="/edit/:id" element={<EmployeeForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
