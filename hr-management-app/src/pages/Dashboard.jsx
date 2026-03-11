import React from 'react';
import { useEmployees } from '../context/EmployeeContext';
import { Users, UserPlus, Briefcase, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
            <p className="text-slate-500 text-sm font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { employees } = useEmployees();

    const totalEmployees = employees.length;
    const recentHires = employees.filter(e => new Date(e.joinDate) > new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)).length;
    const departments = [...new Set(employees.map(e => e.department))].length;

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-800">Dashboard Overiew</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Employees" value={totalEmployees} icon={Users} color="bg-blue-500" />
                <StatCard title="New Hires (90d)" value={recentHires} icon={UserPlus} color="bg-green-500" />
                <StatCard title="Departments" value={departments} icon={Briefcase} color="bg-purple-500" />
                <StatCard title="Growth Rate" value="+12%" icon={TrendingUp} color="bg-orange-500" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Employees</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-500 text-sm">
                                <th className="pb-3 font-medium">Name</th>
                                <th className="pb-3 font-medium">Position</th>
                                <th className="pb-3 font-medium">Department</th>
                                <th className="pb-3 font-medium">Join Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {employees.slice(0, 5).map(emp => (
                                <tr key={emp.id} className="hover:bg-slate-50">
                                    <td className="py-3 text-slate-800 font-medium">{emp.name}</td>
                                    <td className="py-3 text-slate-600">{emp.position}</td>
                                    <td className="py-3 text-slate-600">
                                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                            {emp.department}
                                        </span>
                                    </td>
                                    <td className="py-3 text-slate-600">{emp.joinDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
