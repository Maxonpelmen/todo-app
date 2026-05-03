import React from 'react';

function SortSelect({ sortType, setSortType }) {
  return (
    <select className="sort-select" value={sortType} onChange={(e) => setSortType(e.target.value)}>
      <option value="default">По порядку</option>
      <option value="dateNew">По дате (новые)</option>
      <option value="dateOld">По дате (старые)</option>
      <option value="alphabet">По алфавиту А-Я</option>
      <option value="alphabetRev">По алфавиту Я-А</option>
      <option value="priority">По приоритету</option>
    </select>
  );
}

export default SortSelect;