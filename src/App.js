import React, { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import './index.css';

function App() {
  // Käytetään Reactin statea tehtävien tallentamiseen
  // Jos LocalStoragessa on valmiiksi tallennettuja tehtäviä → ladataan ne
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // Tallennetaan tehtävät LocalStorageen aina kun lista muuttuu
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Lisää uusi tehtävä listaan
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([newTodo, ...todos]); // Uusi tehtävä listan alkuun
  };

  // Vaihda tehtävän tila: completed ↔ kesken
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Poista tehtävä listasta
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="App">
      <h1>ToDo App</h1>
      
      {/* Syöttökenttä uuden tehtävän lisäämiseen */}
      <TodoInput addTodo={addTodo} />
      
      {/* Lista kaikista tehtävistä */}
      <TodoList 
        todos={todos} 
        toggleTodo={toggleTodo} 
        deleteTodo={deleteTodo} 
      />
    </div>
  );
}

export default App;
