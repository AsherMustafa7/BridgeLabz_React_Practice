import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Toolbar from '../toolbar/toolbar';
import Display from '../display/display';
import EmployeeService from '../../services/employee-service';
import './home.scss';

const employeeService = new EmployeeService();

const Home = () => {
  const [employeeArray, setEmployeeArray] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [searchExpand, setSearchExpand] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  // UC 6: Fetch all employees via EmployeeService.getAllEmployee()
  const getAllEmployee = () => {
    setErrorMsg('');
    employeeService
      .getAllEmployee()
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : [];
        setAllEmployees(list);
        setEmployeeArray(list);
      })
      .catch((err) => {
        console.error('Error fetching employees:', err);
        setErrorMsg(
          'Unable to reach JSON Server at http://localhost:3001/employee. Start it with: npm run server'
        );
      });
  };

  useEffect(() => {
    getAllEmployee();
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value;
    setSearchText(query);
    if (!query.trim()) {
      setEmployeeArray(allEmployees);
      return;
    }
    const q = query.toLowerCase();
    const filtered = allEmployees.filter(
      (emp) =>
        (emp.name || '').toLowerCase().includes(q) ||
        (emp.departMent || []).some((d) => d.toLowerCase().includes(q))
    );
    setEmployeeArray(filtered);
  };

  // UC 8: Delete employee from JSON Server
  const handleDelete = (id) => {
    employeeService
      .deleteEmployee(id)
      .then(() => {
        getAllEmployee();
      })
      .catch((err) => {
        console.error('Error deleting employee:', err);
        setErrorMsg('Failed to delete employee. Check JSON Server connection.');
      });
  };

  // UC 7: Navigate to edit form for selected employee
  const handleUpdate = (id) => {
    navigate(`/payroll-form/${id}`);
  };

  return (
    <div className="home-main">
      <Toolbar />
      <div className="column content">
        <div className="emp-detail">
          <div className="detail-text">
            Employee Details
            <span className="count">{employeeArray.length}</span>
          </div>

          <div className="row center button-box">
            <div className="search-box" onClick={() => setSearchExpand(true)}>
              <input
                className={`input ${searchExpand ? 'input-expand' : ''}`}
                type="text"
                value={searchText}
                onChange={handleSearch}
                placeholder="Search name or dept..."
              />
              <span className="search-icon" role="img" aria-label="search">
                🔍
              </span>
            </div>

            <Link to="/payroll-form" className="add-button flex-row-center">
              + Add User
            </Link>
          </div>
        </div>

        {errorMsg && <div className="home-error">{errorMsg}</div>}

        <div className="table-main">
          <Display
            employeeArray={employeeArray}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
