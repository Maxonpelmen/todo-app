import React, { useState, useEffect } from 'react';
import Todo from './Todo';
import FilterButton from './FilterButton';
import Form from './Form';
import Counter from './Counter';
import SortSelect from './SortSelect';
import './App.css';

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed
};
const FILTER_NAMES = Object.keys(FILTER_MAP);

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [sortType, setSortType] = useState('default');

  useEffect(() => {
    const stored = localStorage.getItem('todo_app_data');
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks([
        { id: Date.now() + 1, text: "Изучить React", completed: false, priority: "high", order: 1, createdAt: Date.now() - 86400000 },
        { id: Date.now() + 2, text: "Сделать фильтрацию", completed: false, priority: "medium", order: 2, createdAt: Date.now() - 172800000 },
        { id: Date.now() + 3, text: "Сохранять в localStorage", completed: true, priority: "low", order: 3, createdAt: Date.now() - 259200000 }
      ]);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('todo_app_data', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = (text) => {
    let newText = text.trim();
    if (newText === "") {
      alert("Пожалуйста, введите текст задачи!");
      return;
    }
    if (newText.length > 100) {
      newText = newText.slice(0, 100);
    }
    const maxOrder = tasks.length > 0 ? Math.max(...tasks.map(t => t.order || 0)) + 1 : 0;
    const newTask = {
      id: Date.now(),
      text: newText,
      completed: false,
      priority: "medium",
      order: maxOrder,
      createdAt: Date.now()
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const editTask = (id, newText) => {
    let updatedText = newText.trim();
    if (updatedText === "") {
      alert("Название задачи не может быть пустым!");
      return false;
    }
    if (updatedText.length > 100) {
      updatedText = updatedText.slice(0, 100);
    }
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: updatedText } : task
    ));
    return true;
  };

  const updatePriority = (id, newPriority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, priority: newPriority } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const sortTasks = (taskList) => {
    const sorted = [...taskList];
    switch(sortType) {
      case 'alphabet':
        return sorted.sort((a, b) => a.text.localeCompare(b.text));
      case 'alphabetRev':
        return sorted.sort((a, b) => b.text.localeCompare(a.text));
      case 'priority':
        const priorityRank = { high: 1, medium: 2, low: 3 };
        return sorted.sort((a, b) => (priorityRank[a.priority] || 2) - (priorityRank[b.priority] || 2));
      case 'dateNew':
        return sorted.sort((a, b) => b.createdAt - a.createdAt);
      case 'dateOld':
        return sorted.sort((a, b) => a.createdAt - b.createdAt);
      default:
        return sorted.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  };

  const filteredTasks = tasks.filter(FILTER_MAP[filter]);
  const processedTasks = sortTasks(filteredTasks);

  const taskList = processedTasks.map(task => (
    <Todo
      key={task.id}
      id={task.id}
      text={task.text}
      completed={task.completed}
      priority={task.priority}
      editTask={editTask}
      deleteTask={deleteTask}
      toggleComplete={toggleComplete}
      updatePriority={updatePriority}
    />
  ));

  const filterList = FILTER_NAMES.map(name => (
    <FilterButton
      key={name}
      name={name}
      isPressed={name === filter}
      setFilter={setFilter}
    />
  ));

  return (
    <div className="todo-container">
      <h1>Список дел</h1>
      <div className="sub">Добавляй | Редактируй | Приоритет</div>
      
      <Form addTask={addTask} />
      
      <div className="control-bar">
        <div className="filter-group">
          {filterList}
        </div>
        
        <SortSelect sortType={sortType} setSortType={setSortType} />
        
        <button className="clear-completed" onClick={clearCompleted}>
          Очистить выполненные
        </button>
        <Counter tasks={tasks} />
      </div>
      
      <ul className="tasks-list">
        {taskList}
      </ul>
    </div>
  );
}

export default App;