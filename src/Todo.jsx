import React, { useState } from 'react';

function Todo(props) {
  // --- Хуки для редактирования (строго из MDN) ---
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(props.text);

  const handleChange = (e) => setNewName(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault();
    props.editTask(props.id, newName);
    setIsEditing(false);
  };

  // --- Шаблоны рендеринга (строго из MDN) ---
  const editingTemplate = (
    <form className="edit-mode" onSubmit={handleSubmit}>
      <input type="text" value={newName} onChange={handleChange} maxLength="100" />
      <button type="submit" className="save-edit-btn">Сохранить</button>
      <button type="button" className="delete-btn" onClick={() => setIsEditing(false)}>Отмена</button>
    </form>
  );

  const viewTemplate = (
    <>
      <input type="checkbox" className="task-checkbox" checked={props.completed} onChange={() => props.toggleComplete(props.id)} />
      <span className="task-text">{props.text}</span>
      
      {/* Ваши уникальные элементы: приоритет и дата */}
      <span className={`priority-badge priority-${props.priority}`}>
        {props.priority === 'high' ? 'Высокий' : props.priority === 'medium' ? 'Средний' : 'Низкий'}
      </span>
      <select className="priority-select" value={props.priority} onChange={(e) => props.updatePriority(props.id, e.target.value)}>
        <option value="high">Высокий</option>
        <option value="medium">Средний</option>
        <option value="low">Низкий</option>
      </select>
      
      <div className="task-actions">
        <button className="edit-btn" onClick={() => setIsEditing(true)}>Ред.</button>
        <button className="delete-btn" onClick={() => props.deleteTask(props.id)}>Удалить</button>
      </div>
    </>
  );

  // --- Условный рендеринг (строго из MDN) ---
  return (
    <li className={`task-item ${props.completed ? 'completed' : ''}`}>
      {isEditing ? editingTemplate : viewTemplate}
    </li>
  );
}

export default Todo;