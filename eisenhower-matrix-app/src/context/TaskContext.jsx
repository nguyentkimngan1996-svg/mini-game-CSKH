import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTask = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('eisenhower-tasks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('eisenhower-tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Request notification permission on mount
    useEffect(() => {
        if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
        }
    }, []);

    // Check for notifications every minute
    useEffect(() => {
        const checkReminders = () => {
            const now = new Date().getTime();

            const updatedTasks = tasks.map(task => {
                if (task.isCompleted || task.notified || !task.deadline) return task;

                const deadlineTime = new Date(task.deadline).getTime();
                const timeDiff = deadlineTime - now;
                const minutesDiff = timeDiff / (1000 * 60);

                // Notify if within 15 minutes window (0 < minutes <= 15)
                if (minutesDiff > 0 && minutesDiff <= 15) {
                    if (Notification.permission === 'granted') {
                        new Notification(`Sắp đến hạn: ${task.title}`, {
                            body: `Công việc này sẽ đến hạn trong ${Math.ceil(minutesDiff)} phút nữa!`,
                            icon: '/vite.svg'
                        });
                    }
                    return { ...task, notified: true };
                }
                return task;
            });

            // Only update state if something changed to avoid re-renders loop
            const hasUpdates = updatedTasks.some((t, i) => t.notified !== tasks[i].notified);
            if (hasUpdates) {
                setTasks(updatedTasks);
            }
        };

        // Check immediately and then every 30 seconds
        checkReminders();
        const interval = setInterval(checkReminders, 30000);
        return () => clearInterval(interval);
    }, [tasks]);

    const addTask = (task) => {
        setTasks([...tasks, { ...task, id: crypto.randomUUID(), notified: false, isCompleted: false }]);
    };

    const updateTask = (id, updatedFields) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedFields } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const toggleComplete = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, toggleComplete }}>
            {children}
        </TaskContext.Provider>
    );
};
