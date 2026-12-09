import React from 'react';
import { Link } from 'react-router-dom';
import './toolbar.scss';

const Toolbar = () => {
  return (
    <header className="toolbar-header">
      <Link to="/home" className="logo-content">
        <div className="logo-badge">₹</div>
        <div>
          <span className="emp-text">EMPLOYEE</span>
          <span className="emp-text emp-payroll">PAYROLL</span>
        </div>
      </Link>
      <nav className="toolbar-nav">
        <Link to="/home">Dashboard</Link>
        <Link to="/payroll-form">Add Employee</Link>
        <Link to="/helloworld">HelloWorld</Link>
      </nav>
    </header>
  );
};

export default Toolbar;
