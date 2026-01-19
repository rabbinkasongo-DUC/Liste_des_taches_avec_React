import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, removeTask } from '../features/todoSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();

  if (!task) return null; 

  return (
    <div className={`task ${task.isDone ? 'done' : ''}`}>
  <span>{task.description}</span>

  <div className="task-actions">
    <button className="success" onClick={() => dispatch(toggleTask(task.id))}>
      {task.isDone ? '↩' : '✔'}
    </button>
    <button className="danger" onClick={() => dispatch(removeTask(task.id))}>
      🗑
    </button>
  </div>
</div>
  );
};

export default Task;
