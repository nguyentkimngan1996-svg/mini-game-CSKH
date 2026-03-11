import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useTask } from '../context/TaskContext';

const TaskForm = ({ onClose }) => {
    const { addTask } = useTask();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        deadline: '',
        isUrgent: false,
        isImportant: false
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-bold text-gray-800">Thêm công việc mới</h2>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                        <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Nhập tên công việc..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                        <textarea
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            rows="3"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Chi tiết công việc..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Hạn chót (để nhắc nhở)</label>
                        <input
                            type="datetime-local"
                            required
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            value={formData.deadline}
                            onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                        />
                        <p className="text-xs text-gray-500 mt-1">Sẽ có thông báo trước 15 phút.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className={`p-3 rounded-lg border cursor-pointer transition ${formData.isUrgent ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-transparent'}`}
                            onClick={() => setFormData({ ...formData, isUrgent: !formData.isUrgent })}>
                            <div className="flex items-center gap-2 font-medium">
                                <input type="checkbox" checked={formData.isUrgent} readOnly className="pointer-events-none" />
                                Khẩn cấp
                            </div>
                        </div>

                        <div className={`p-3 rounded-lg border cursor-pointer transition ${formData.isImportant ? 'bg-blue-50 border-blue-500' : 'bg-gray-50 border-transparent'}`}
                            onClick={() => setFormData({ ...formData, isImportant: !formData.isImportant })}>
                            <div className="flex items-center gap-2 font-medium">
                                <input type="checkbox" checked={formData.isImportant} readOnly className="pointer-events-none" />
                                Quan trọng
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition shadow-sm mt-2"
                    >
                        Tạo công việc
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
