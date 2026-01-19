import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, setFilter } from '../features/todoSlice';

const AddTask = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();
  const filter = useSelector(state => state.todos.filter);

  const handleAdd = () => {
    if (text.trim() === '') return;
    dispatch(addTask(text));
    setText('');
  };

  return (
    <div className="mb-3">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nouvelle tâche..."
      />

      <button className="primary" onClick={handleAdd}>
        Ajouter
      </button>

      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          Toutes
        </button>
        <button
          className={filter === 'done' ? 'active' : ''}
          onClick={() => dispatch(setFilter('done'))}
        >
          Faites
        </button>
        <button
          className={filter === 'notDone' ? 'active' : ''}
          onClick={() => dispatch(setFilter('notDone'))}
        >
          À faire
        </button>
      </div>
    </div>
  );
};

export default AddTask;
