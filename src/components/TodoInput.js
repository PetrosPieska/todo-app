import React, { useState } from 'react';

function TodoInput({ addTodo }) {
  // State uuden tehtävän tekstille
  const [text, setText] = useState('');

  // Käsitellään lomakkeen lähetys
  const handleSubmit = (e) => {
    e.preventDefault(); // Estetään sivun latautuminen
    if (!text.trim()) return; // Ei lisätä tyhjää tehtävää
    addTodo(text); // Kutsutaan App-komponentin addTodo-funktiota
    setText(''); // Tyhjennetään syöttökenttä
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      {/* Tekstikenttä uuden tehtävän kirjoittamiseen */}
      <input
        type="text"
        placeholder="Lisää uusi tehtävä..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      {/* Lähetä-painike */}
      <button type="submit">Lisää</button>
    </form>
  );
}

export default TodoInput;
