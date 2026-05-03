import React from 'react';

function Counter({ tasks }) {
  const remaining = tasks.filter(task => !task.completed).length;
  return <div className="task-counter">{remaining} осталось</div>;
}

export default Counter;