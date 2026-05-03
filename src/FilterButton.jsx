import React from 'react';

function FilterButton(props) {
  return (
    <button
      type="button"
      className={`filter-btn ${props.isPressed ? 'active' : ''}`}
      onClick={() => props.setFilter(props.name)}
    >
      {props.name === 'All' ? 'Все' : props.name === 'Active' ? 'Активные' : 'Выполненные'}
    </button>
  );
}

export default FilterButton;