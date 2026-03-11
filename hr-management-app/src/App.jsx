import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import { EmployeeProvider } from './context/EmployeeContext';

// Simple placeholder for Departments
const Departments = () => (
    <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Departments</h2>
        <p className="text-slate-500 mt-2">Department management feature coming soon.</p>
    </div>
);

// Simple placeholder for Settings
const Settings = () => (
    <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
        <p className="text-slate-500 mt-2">System settings configuration.</p>
    </div>
);

function App() {
    return (
        <EmployeeProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="employees" element={<EmployeeList />} />
                        <Route path="departments" element={<Departments />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </EmployeeProvider>
    );
}

export default App;
