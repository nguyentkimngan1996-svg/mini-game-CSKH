import React from 'react';
import { useTask } from '../context/TaskContext';
import TaskCard from './TaskCard';

const Matrix = () => {
    const { tasks } = useTask();

    const filterTasks = (urgent, important) => {
        return tasks.filter(t => t.isUrgent === urgent && t.isImportant === important);
    };

    const Quadrant = ({ title, tasks, colorClass, description }) => (
        <div className={`flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden`}>
            <div className={`p-3 font-bold text-center border-b ${colorClass}`}>
                {title}
                <div className="text-xs font-normal opacity-80 mt-1">{description}</div>
            </div>
            <div className="flex-1 p-3 overflow-y-auto bg-gray-50 min-h-[200px]">
                {tasks.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-gray-400 text-sm italic">
                        Chưa có công việc
                    </div>
                ) : (
                    tasks.map(task => <TaskCard key={task.id} task={task} />)
                )}
            </div>
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 h-full overflow-hidden p-1">
            <Quadrant
                title="DO FIRST (Làm ngay)"
                description="Khẩn cấp & Quan trọng"
                colorClass="bg-red-100 text-red-800"
                tasks={filterTasks(true, true)}
            />
            <Quadrant
                title="SCHEDULE (Lên lịch)"
                description="Quan trọng, Không khẩn cấp"
                colorClass="bg-blue-100 text-blue-800"
                tasks={filterTasks(false, true)}
            />
            <Quadrant
                title="DELEGATE (Giao việc)"
                description="Khẩn cấp, Không quan trọng"
                colorClass="bg-yellow-100 text-yellow-800"
                tasks={filterTasks(true, false)}
            />
            <Quadrant
                title="DON'T DO (Loại bỏ)"
                description="Không khẩn cấp, Không quan trọng"
                colorClass="bg-gray-200 text-gray-700"
                tasks={filterTasks(false, false)}
            />
        </div>
    );
};

export default Matrix;
