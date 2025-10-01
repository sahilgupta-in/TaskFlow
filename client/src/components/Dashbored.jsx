import React, { useState, useEffect } from 'react';

const Dashbored = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [user, setUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setProfileError('No token found');
      setProfileLoading(false);
      return;
    }
    try {
      const response = await fetch('http://localhost:3001/api/profile', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
      } else {
        setProfileError(data.error || 'Failed to fetch profile');
      }
    } catch (err) {
      setProfileError('Network error');
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProfile();
  }, []);

  const fetchTasks = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('No token found');
      setLoading(false);
      return;
    }
    try {
      const response = await fetch('http://localhost:3001/api/tasks', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setTasks(data.tasks);
      } else {
        setError(data.error || 'Failed to fetch tasks');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTaskTitle.trim()) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:3001/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title: newTaskTitle, description: newTaskDescription }),
      });
      const data = await response.json();
      if (response.ok) {
        setTasks([...tasks, data.task]);
        setNewTaskTitle('');
        setNewTaskDescription('');
      } else {
        setError(data.error || 'Failed to add task');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const toggleTaskCompletion = async (id, completed) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:3001/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: !completed }),
      });
      const data = await response.json();
      if (response.ok) {
        setTasks(tasks.map(task => task._id === id ? data.task : task));
      } else {
        setError(data.error || 'Failed to update task');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const deleteTask = async (id) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:3001/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (response.ok) {
        setTasks(tasks.filter(task => task._id !== id));
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to delete task');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const inProgressTasks = totalTasks - completedTasks;
  // Assuming high priority is not implemented, set to 0 or based on some logic
  const highPriorityTasks = 0;

  const taskSummary = [
    { label: 'Total Tasks', count: totalTasks, icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6h6v6m2 4H7a2 2 0 01-2-2V7a2 2 0 012-2h3l2-2h4a2 2 0 012 2v14a2 2 0 01-2 2z" />
      </svg>
    ) },
    { label: 'Completed', count: completedTasks, icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ) },
    { label: 'In Progress', count: inProgressTasks, icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
      </svg>
    ) },
    { label: 'High Priority', count: highPriorityTasks, icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ) },
  ];

  // For recent activity, show the last 5 tasks, sorted by completion status or something
  const recentActivity = tasks.slice(-5).reverse().map(task => ({
    task: task.title,
    status: task.completed ? 'completed' : 'in progress',
    time: 'Recently', // Since no timestamp, use placeholder
  }));

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">{error}</div>;
  }

  if (profileLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading profile...</div>;
  }

  if (profileError) {
    return <div className="flex justify-center items-center min-h-screen text-red-500">{profileError}</div>;
  }

  const username = user?.name || user?.email || 'User';

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-100 flex flex-col justify-between p-6 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}>
        <div>
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-xl font-bold">TaskFlow</h1>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="space-y-4">
            <button className="flex items-center gap-3 text-gray-900 font-semibold bg-gray-200 rounded-md px-3 py-2 w-full text-left">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" />
              </svg>
              Dashboard
            </button>
            <button className="flex items-center gap-3 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md w-full text-left">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6h6v6m2 4H7a2 2 0 01-2-2V7a2 2 0 012-2h3l2-2h4a2 2 0 012 2v14a2 2 0 01-2 2z" />
              </svg>
              Tasks
            </button>
            <button className="flex items-center gap-3 text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md w-full text-left">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 15c2.21 0 4.29.56 6.121 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Profile
            </button>
          </nav>
        </div>
        <div className="mt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-600 text-white rounded-full h-10 w-10 flex items-center justify-center font-semibold uppercase">
              {username.charAt(0)}
            </div>
            <div>
              <p className="font-semibold">{username}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-2 text-gray-700 hover:bg-gray-200 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8">
        <div className="flex items-center justify-between mb-4 md:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, {username}!</h2>
        <p className="text-gray-600 mb-8">Here's an overview of your tasks</p>

        {/* Add new task */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <h3 className="text-xl font-semibold mb-4">Add New Task</h3>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Task title"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2"
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2"
            />
            <button
              onClick={addTask}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Task summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {taskSummary.map(({ label, count, icon }) => (
            <div key={label} className="bg-white rounded-lg p-6 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{label}</p>
                <p className="text-2xl font-bold">{count}</p>
              </div>
              <div>{icon}</div>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <section className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-semibold mb-1">Recent Activity</h3>
          <p className="text-gray-600 mb-4">Your latest task updates</p>
          <ul className="space-y-3">
            {recentActivity.map((activity, index) => {
              const task = tasks[tasks.length - 1 - index]; // Get the actual task object
              return (
                <li key={task._id} className="flex justify-between items-center">
                  <div>
                    <span className="font-semibold">{activity.task}</span>{' '}
                    <span className="text-gray-500 italic lowercase">{activity.status}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTaskCompletion(task._id, task.completed)}
                      className={`px-2 py-1 rounded text-sm ${task.completed ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}
                    >
                      {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
                    </button>
                    <button
                      onClick={() => deleteTask(task._id)}
                      className="px-2 py-1 rounded text-sm bg-red-100 text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Dashbored;
