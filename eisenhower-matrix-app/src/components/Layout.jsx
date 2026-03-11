import React, { useState } from 'react';
import Matrix from './Matrix';
import TaskForm from './TaskForm';
import { Plus } from 'lucide-react';

const Layout = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <div className="flex flex-col h-screen bg-gray-100 overflow-hidden">
            <header className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm z-10">
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Eisenhower Matrix
                    </h1>
                    <p className="text-gray-500 text-sm">Quản lý công việc hiệu quả</p>
                </div>

                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-md hover:shadow-lg active:scale-95"
                >
                    <Plus size={20} />
                    <span>Thêm công việc</span>
                </button>
            </header>

            <main className="flex-1 p-4 md:p-6 overflow-hidden">
                <Matrix />
            </main>

            {isFormOpen && <TaskForm onClose={() => setIsFormOpen(false)} />}
        </div>
    );
};

export default Layout;
