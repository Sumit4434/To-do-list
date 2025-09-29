import React from 'react';

function Task({ task, index, deleteTask }) {
  return (
    <li>
      {task} 
      <button onClick={() => deleteTask(index)}>Delete</button>
    </li>
  );
}

export default Task;
