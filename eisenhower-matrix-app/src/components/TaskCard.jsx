import React from 'react';
import { Trash2, CheckCircle, Circle, AlertTriangle, Clock } from 'lucide-react';
import { useTask } from '../context/TaskContext';

const TaskCard = ({ task }) => {
    const { deleteTask, toggleComplete } = useTask();

    const getUrgencyColor = () => {
        if (task.isUrgent && task.isImportant) return 'border-red-500 bg-red-50'; // Do First
        if (!task.isUrgent && task.isImportant) return 'border-blue-500 bg-blue-50'; // Schedule
        if (task.isUrgent && !task.isImportant) return 'border-yellow-500 bg-yellow-50'; // Delegate
        return 'border-gray-400 bg-gray-50'; // Don't Do
    };

    const isExpired = task.deadline && new Date(task.deadline) < new Date() && !task.isCompleted;

    return (
        <div className={`p-4 mb-3 rounded-lg border-l-4 shadow-sm transition-all hover:shadow-md ${getUrgencyColor()} ${task.isCompleted ? 'opacity-50' : ''}`}>
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <h3 className={`font-semibold text-gray-800 ${task.isCompleted ? 'line-through' : ''}`}>{task.title}</h3>
                    {task.description && <p className="text-sm text-gray-600 mt-1">{task.description}</p>}

                    {task.deadline && (
                        <div className={`flex items-center text-xs mt-2 ${isExpired ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                            <Clock size={12} className="mr-1" />
                            {new Date(task.deadline).toLocaleString()}
                            {isExpired && <span className="ml-1">(Quá hạn)</span>}
                        </div>
                    )}
                </div>

                <div className="flex gap-2 ml-2">
                    <button
                        onClick={() => toggleComplete(task.id)}
                        className="text-green-600 hover:text-green-700 transition"
                        title="Đánh dấu hoàn thành"
                    >
                        {task.isCompleted ? <CheckCircle size={20} /> : <Circle size={20} />}
                    </button>

                    <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-500 hover:text-red-700 transition"
                        title="Xóa"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
