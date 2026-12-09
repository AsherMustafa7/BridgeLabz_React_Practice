import React from 'react';
import { PROFILE_MAP } from '../../assets/profile-images';
import './display.scss';

const Display = ({ employeeArray = [], onDelete, onUpdate }) => {
  return (
    <table id="display" className="display">
      <thead>
        <tr>
          <th></th>
          <th>NAME</th>
          <th>GENDER</th>
          <th>DEPARTMENT</th>
          <th>SALARY</th>
          <th>START DATE</th>
          <th>ACTIONS</th>
        </tr>
      </thead>
      <tbody>
        {employeeArray.length === 0 ? (
          <tr>
            <td colSpan="7" className="empty-row">
              No employees found. Click &ldquo;+ Add User&rdquo; to add an employee.
            </td>
          </tr>
        ) : (
          employeeArray.map((element, index) => (
            <tr key={element.id || index}>
              <td>
                <img
                  className="profile"
                  src={PROFILE_MAP[element.profileUrl] || PROFILE_MAP['profile-1']}
                  alt={element.name}
                />
              </td>
              <td>{element.name}</td>
              <td>{element.gender}</td>
              <td>
                <div className="dept-list">
                  {(element.departMent || element.departMentValue || []).map((dept) => (
                    <span key={dept} className="dept-label">
                      {dept}
                    </span>
                  ))}
                </div>
              </td>
              <td>₹ {element.salary}</td>
              <td>{element.startDate}</td>
              <td className="actions-cell">
                <button
                  type="button"
                  className="action-btn delete-btn"
                  title="Delete employee"
                  onClick={() => onDelete && onDelete(element.id)}
                >
                  🗑
                </button>
                <button
                  type="button"
                  className="action-btn edit-btn"
                  title="Edit employee"
                  onClick={() => onUpdate && onUpdate(element.id)}
                >
                  ✎
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default Display;
