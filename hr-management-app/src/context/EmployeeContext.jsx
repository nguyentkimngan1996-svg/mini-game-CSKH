import React, { createContext, useContext, useState, useEffect } from 'react';

const EmployeeContext = createContext();

const initialEmployees = [
    { id: 1, name: 'Nguyen Van A', position: 'Developer', department: 'IT', email: 'a.nguyen@example.com', joinDate: '2024-01-15' },
    { id: 2, name: 'Tran Thi B', position: 'Manager', department: 'HR', email: 'b.tran@example.com', joinDate: '2023-11-01' },
    { id: 3, name: 'Le Van C', position: 'Designer', department: 'Design', email: 'c.le@example.com', joinDate: '2024-02-10' },
];

export const EmployeeProvider = ({ children }) => {
    const [employees, setEmployees] = useState(() => {
        const saved = localStorage.getItem('employees');
        return saved ? JSON.parse(saved) : initialEmployees;
    });

    useEffect(() => {
        localStorage.setItem('employees', JSON.stringify(employees));
    }, [employees]);

    const addEmployee = (emp) => {
        const newEmp = { ...emp, id: Date.now() };
        setEmployees([...employees, newEmp]);
    };

    const deleteEmployee = (id) => {
        setEmployees(employees.filter(e => e.id !== id));
    };

    return (
        <EmployeeContext.Provider value={{ employees, addEmployee, deleteEmployee }}>
            {children}
        </EmployeeContext.Provider>
    );
};

export const useEmployees = () => useContext(EmployeeContext);
