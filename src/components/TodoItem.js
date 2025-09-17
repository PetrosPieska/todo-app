import React from 'react';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Klikkaamalla tekstiä vaihdetaan tila */}
      <span onClick={() => toggleTodo(todo.id)}>
        {todo.text}
      </span>
      
      {/* Poistonappi */}
      <button onClick={() => deleteTodo(todo.id)}>Poista</button>
    </li>
  );
}

export default TodoItem;
