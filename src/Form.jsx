import React, { useState } from 'react';

function Form(props) {
  const [name, setName] = useState('');

  const handleChange = (e) => setName(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Введите текст задачи!');
    props.addTask(name);
    setName('');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Что нужно сделать? (макс. 100 символов)" maxLength="100" value={name} onChange={handleChange} />
      <button type="submit">Добавить</button>
    </form>
  );
}

export default Form;