import React, { useState, useEffect } from 'react';
import './App.css';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './services/api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const handleAddEmployee = async (employeeData) => {
    try {
      const newEmployee = await createEmployee(employeeData);
      setEmployees([...employees, newEmployee]);
      setShowForm(false);
    } catch (error) {
      console.error('Error adding employee:', error);
      throw error;
    }
  };

  const handleUpdateEmployee = async (id, employeeData) => {
    try {
      const updatedEmployee = await updateEmployee(id, employeeData);
      setEmployees(employees.map(emp => emp.id === id ? updatedEmployee : emp));
      setEditingEmployee(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating employee:', error);
      throw error;
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(id);
        setEmployees(employees.filter(emp => emp.id !== id));
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingEmployee(null);
    setShowForm(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Employee Management System</h1>
      </header>
      <main className="App-main">
        {!showForm ? (
          <div>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              Add New Employee
            </button>
            <EmployeeList
              employees={employees}
              onEdit={handleEditClick}
              onDelete={handleDeleteEmployee}
            />
          </div>
        ) : (
          <EmployeeForm
            employee={editingEmployee}
            onSubmit={editingEmployee ? 
              (data) => handleUpdateEmployee(editingEmployee.id, data) : 
              handleAddEmployee
            }
            onCancel={handleCancel}
          />
        )}
      </main>
    </div>
  );
}

export default App;
