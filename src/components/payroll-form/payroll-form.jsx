import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Toolbar from '../toolbar/toolbar';
import EmployeeService from '../../services/employee-service';
import config from '../../config/config';
import { PROFILE_OPTIONS } from '../../assets/profile-images';
import './payroll-form.scss';

const ALL_DEPARTMENTS = ['HR', 'Sales', 'Finance', 'Engineer', 'Others'];
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const YEARS = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019'];

const INITIAL_STATE = {
  name: '',
  profileUrl: '',
  gender: '',
  departMentValue: [],
  salary: '',
  day: '1',
  month: 'Jan',
  year: '2020',
  notes: '',
  isUpdate: false,
  error: {
    name: '',
    profileUrl: '',
    gender: '',
    department: '',
    salary: '',
    startDate: '',
  },
};

const employeeService = new EmployeeService();

const PayrollForm = () => {
  const [formValue, setForm] = useState(INITIAL_STATE);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  // UC 7 & UC 9: Load existing employee data when editing via /payroll-form/:id
  useEffect(() => {
    if (!id) return;
    employeeService
      .getEmployee(id)
      .then((emp) => {
        if (!emp) return;
        const [day = '1', month = 'Jan', year = '2020'] = (emp.startDate || '').split(' ');
        setForm({
          ...INITIAL_STATE,
          name: emp.name || '',
          profileUrl: emp.profileUrl || '',
          gender: emp.gender || '',
          departMentValue: emp.departMent || [],
          salary: emp.salary || '',
          day,
          month,
          year,
          notes: emp.notes || '',
          isUpdate: true,
        });
      })
      .catch(() => {
        setStatusMsg({
          type: 'error',
          text: `Could not fetch employee details from ${config.apiMode} API (${config.baseUrl}).`,
        });
      });
  }, [id]);

  const changeValue = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onCheckChange = (dept) => {
    setForm((prev) => {
      const exists = prev.departMentValue.includes(dept);
      const updated = exists
        ? prev.departMentValue.filter((d) => d !== dept)
        : [...prev.departMentValue, dept];
      return { ...prev, departMentValue: updated };
    });
  };

  const validateForm = () => {
    const errors = {
      name: '',
      profileUrl: '',
      gender: '',
      department: '',
      salary: '',
      startDate: '',
    };
    let hasError = false;

    if (!formValue.name.trim() || !/^[A-Z][a-zA-Z\s]{2,}$/.test(formValue.name.trim())) {
      errors.name = 'Name must start with a capital letter and have at least 3 characters.';
      hasError = true;
    }
    if (!formValue.profileUrl) {
      errors.profileUrl = 'Please select a profile image.';
      hasError = true;
    }
    if (!formValue.gender) {
      errors.gender = 'Please select a gender.';
      hasError = true;
    }
    if (formValue.departMentValue.length === 0) {
      errors.department = 'Please select at least one department.';
      hasError = true;
    }
    if (!formValue.salary || Number(formValue.salary) <= 0) {
      errors.salary = 'Please enter a valid positive salary.';
      hasError = true;
    }
    if (!formValue.day || !formValue.month || !formValue.year) {
      errors.startDate = 'Please select a valid start date.';
      hasError = true;
    }

    setForm((prev) => ({ ...prev, error: errors }));
    return hasError;
  };

  // UC 3, UC 4, UC 5 & UC 7: Save (POST) or Update (PUT) employee via AxiosService
  const save = async (event) => {
    event.preventDefault();
    setStatusMsg({ type: '', text: '' });

    if (validateForm()) {
      return;
    }

    const employeePayload = {
      name: formValue.name.trim(),
      departMent: formValue.departMentValue,
      gender: formValue.gender,
      salary: formValue.salary,
      startDate: `${formValue.day} ${formValue.month} ${formValue.year}`,
      notes: formValue.notes,
      profileUrl: formValue.profileUrl,
    };

    try {
      if (formValue.isUpdate && id) {
        await employeeService.updateEmployee(id, employeePayload);
        setStatusMsg({ type: 'success', text: 'Employee updated successfully!' });
      } else {
        await employeeService.addEmployee(employeePayload);
        setStatusMsg({ type: 'success', text: 'Employee added successfully!' });
        setForm(INITIAL_STATE);
      }
      setTimeout(() => navigate('/home'), 900);
    } catch (err) {
      console.error('Error saving employee:', err);
      setStatusMsg({
        type: 'error',
        text: `Failed to save employee to ${config.apiMode} API (${config.baseUrl}). Ensure the backend server is running.`,
      });
    }
  };

  const reset = () => {
    setForm(INITIAL_STATE);
    setStatusMsg({ type: '', text: '' });
  };

  return (
    <div className="payroll-main">
      <Toolbar />
      <div className="content">
        <form className="form" onSubmit={save}>
          <div className="form-head">
            {formValue.isUpdate ? 'Update Employee Payroll Form' : 'Employee Payroll Form'}
          </div>

          {statusMsg.text && (
            <div className={`status-banner ${statusMsg.type}`}>{statusMsg.text}</div>
          )}

          <div className="row">
            <label className="label text" htmlFor="name">Name</label>
            <input
              className="input"
              type="text"
              id="name"
              name="name"
              value={formValue.name}
              onChange={changeValue}
              placeholder="Your name.."
            />
          </div>
          {formValue.error.name && <div className="error">{formValue.error.name}</div>}

          <div className="row">
            <label className="label text">Profile image</label>
            <div className="profile-radio-button">
              {PROFILE_OPTIONS.map((opt) => (
                <label key={opt.key} className="profile-option">
                  <input
                    type="radio"
                    name="profileUrl"
                    checked={formValue.profileUrl === opt.key}
                    value={opt.key}
                    onChange={changeValue}
                  />
                  <img className="profile" src={opt.src} alt={opt.label} />
                </label>
              ))}
            </div>
          </div>
          {formValue.error.profileUrl && <div className="error">{formValue.error.profileUrl}</div>}

          <div className="row">
            <label className="label text">Gender</label>
            <div className="radio-group">
              <label htmlFor="male">
                <input
                  type="radio"
                  id="male"
                  name="gender"
                  value="male"
                  checked={formValue.gender === 'male'}
                  onChange={changeValue}
                />
                Male
              </label>
              <label htmlFor="female">
                <input
                  type="radio"
                  id="female"
                  name="gender"
                  value="female"
                  checked={formValue.gender === 'female'}
                  onChange={changeValue}
                />
                Female
              </label>
            </div>
          </div>
          {formValue.error.gender && <div className="error">{formValue.error.gender}</div>}

          <div className="row">
            <label className="label text">Department</label>
            <div className="checkbox-group">
              {ALL_DEPARTMENTS.map((item) => (
                <label key={item} htmlFor={item}>
                  <input
                    className="checkbox"
                    type="checkbox"
                    id={item}
                    checked={formValue.departMentValue.includes(item)}
                    onChange={() => onCheckChange(item)}
                    value={item}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
          {formValue.error.department && <div className="error">{formValue.error.department}</div>}

          <div className="row">
            <label className="label text" htmlFor="salary">Salary</label>
            <input
              className="input"
              type="number"
              id="salary"
              name="salary"
              value={formValue.salary}
              onChange={changeValue}
              placeholder="Salary"
            />
          </div>
          {formValue.error.salary && <div className="error">{formValue.error.salary}</div>}

          <div className="row">
            <label className="label text" htmlFor="day">Start Date</label>
            <div className="date-selects">
              <select id="day" name="day" value={formValue.day} onChange={changeValue}>
                {DAYS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select id="month" name="month" value={formValue.month} onChange={changeValue}>
                {MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select id="year" name="year" value={formValue.year} onChange={changeValue}>
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
          {formValue.error.startDate && <div className="error">{formValue.error.startDate}</div>}

          <div className="row">
            <label className="label text" htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              className="input notes-input"
              value={formValue.notes}
              onChange={changeValue}
              placeholder="Additional notes..."
            />
          </div>

          <div className="buttonParent">
            <Link to="/home" className="resetButton button cancelButton">
              Cancel
            </Link>
            <div className="submit-reset">
              <button type="submit" className="button submitButton" id="submitButton">
                {formValue.isUpdate ? 'Update' : 'Submit'}
              </button>
              <button type="button" onClick={reset} className="resetButton button">
                Reset
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PayrollForm;
