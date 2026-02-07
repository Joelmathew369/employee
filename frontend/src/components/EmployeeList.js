import React from 'react';
import './EmployeeList.css';

const EmployeeList = ({ employees, onEdit, onDelete }) => {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees found. Add your first employee to get started!</p>
      </div>
    );
  }

  return (
    <div className="employee-list">
      <h2>Employee List</h2>
      <div className="employee-grid">
        {employees.map(employee => (
          <div key={employee.id} className="employee-card">
            <div className="employee-header">
              <h3>{employee.name}</h3>
            </div>
            <div className="employee-details">
              <p><strong>Role:</strong> {employee.role}</p>
              {employee.salary && (
                <p><strong>Salary:</strong> {parseFloat(employee.salary).toLocaleString()} Rupees</p>
              )}
            </div>
            <div className="employee-actions">
              <button
                className="btn btn-edit"
                onClick={() => onEdit(employee)}
              >
                Edit
              </button>
              <button
                className="btn btn-delete"
                onClick={() => onDelete(employee.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
