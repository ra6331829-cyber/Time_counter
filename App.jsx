import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// Main App component
const App = () => {
  const [timer, setTimer] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [error, setError] = useState('');

  const intervalRef = useRef(null);

  useEffect(() => {
    // Start or clear the timer interval
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (!isActive && timer !== 0) {
      clearInterval(intervalRef.current);
    }

    // Handle timer completion
    if (timer === 0) {
      setIsActive(false);
      clearInterval(intervalRef.current);
      // You can add a notification or sound here
    }

    // Cleanup on unmount
    return () => clearInterval(intervalRef.current);
  }, [isActive, timer]);

  // Handle Start/Pause button click
  const handleStartPause = () => {
    setIsActive(!isActive);
  };

  // Handle Reset button click
  const handleReset = () => {
    setIsActive(false);
    setTimer(25 * 60);
  };

  // Add a new task
  const handleAddTask = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (newTask.trim().length < 3) {
        setError('Task minimum length is 3');
        return;
      }
      if (newTask.trim() === '') {
        setError('Task is required');
        return;
      }
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask('');
      setError('');
    }
  };

  // Toggle task completion
  const handleToggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Format time (MM:SS)
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <>
     
      <div className="app-container">
        <div className="main-card">
          <h1 className="main-title">
            Pomodoro Timer
          </h1>
          
          <div className="timer-display">
            <div className="timer-box">
              {formatTime(timer).split(':')[0]}
            </div>
            <div className="timer-box">
              {formatTime(timer).split(':')[1]}
            </div>
          </div>
          <div className="timer-labels">
            <span>Minutes</span>
            <span>Seconds</span>
          </div>

          <div className="control-buttons">
            <button
              onClick={handleStartPause}
              className={`btn ${isActive ? 'btn-pause' : 'btn-start'}`}
            >
              {isActive ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={handleReset}
              className="btn btn-reset"
            >
              Reset
            </button>
          </div>

          <div className="tasks-section">
            <h2 className="tasks-section-title">My Tasks</h2>

            <div className="task-input-container">
              <input
                type="text"
                value={newTask}
                onChange={(e) => {
                  setNewTask(e.target.value);
                  setError('');
                }}
                onKeyDown={handleAddTask}
                placeholder="Add a new task..."
                className="task-input"
              />
            </div>
            {error && (
              <p className="error-message">{error}</p>
            )}
            
            <ul className="task-list">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="task-item"
                >
                  <div className="task-item-content">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleTask(task.id)}
                      className="task-checkbox"
                    />
                    <span
                      className={`task-text ${task.completed ? 'completed' : ''}`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="delete-btn"
                    aria-label="Delete Task"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
