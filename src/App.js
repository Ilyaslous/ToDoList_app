import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [dueInput, setDueInput] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDue, setEditDue] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  const handleSaveTodos = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
    setSaveMessage('Todos saved!');
    setLastSaved(Date.now());
    setTimeout(() => setSaveMessage(''), 2000);
  };

  useEffect(() => {
    setLastSaved(null);
  }, [todos]);

  const handleAddTodo = () => {
    if (input.trim() === '') return;
    setTodos([...todos, { text: input, due: dueInput, done: false }]);
    setInput('');
    setDueInput('');
  };

  const handleDeleteTodo = (indexToDelete) => {
    if (window.confirm('Delete this todo?')) {
      setTodos(todos.filter((_, idx) => idx !== indexToDelete));
    }
  };

  const handleToggleDone = (indexToToggle) => {
    setTodos(
      todos.map((todo, idx) =>
        idx === indexToToggle ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // Editing
  const handleEditTodo = (index) => {
    setEditIndex(index);
    setEditText(todos[index].text);
    setEditDue(todos[index].due || '');
  };

  const handleSaveEdit = () => {
    setTodos(
      todos.map((todo, idx) =>
        idx === editIndex ? { ...todo, text: editText, due: editDue } : todo
      )
    );
    setEditIndex(null);
    setEditText('');
    setEditDue('');
  };

  const handleCancelEdit = () => {
    setEditIndex(null);
    setEditText('');
    setEditDue('');
  };

  const remaining = todos.filter(todo => !todo.done).length;
  const unsaved = lastSaved === null;

  return (
    <div style={{
      maxWidth: 400,
      margin: '40px auto',
      padding: 32,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
      borderRadius: 16,
      background: '#fff',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{textAlign: 'center'}}>To Do List</h1>
      <div style={{ marginBottom: 16 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task"
          style={{
            padding: '8px',
            borderRadius: 6,
            border: '1px solid #ccc',
            fontSize: 16,
            width: '60%'
          }}
        />
        <input
          type="datetime-local"
          value={dueInput}
          onChange={e => setDueInput(e.target.value)}
          style={{
            marginLeft: 8,
            padding: '8px',
            borderRadius: 6,
            border: '1px solid #ccc',
            fontSize: 16,
            width: '35%'
          }}
        />
        <button
          onClick={handleAddTodo}
          style={{
            marginLeft: 8,
            padding: '8px 12px',
            borderRadius: 6,
            border: 'none',
            background: '#007bff',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 16,
            cursor: 'pointer'
          }}
        >
          Add
        </button>
      </div>
      <div style={{marginBottom: 8, fontSize: 15, color: '#555'}}>
        {remaining} task{remaining !== 1 ? 's' : ''} left
      </div>
      <button
        onClick={handleSaveTodos}
        style={{
          backgroundColor: unsaved ? 'green' : '#aaa',
          color: 'white',
          border: 'none',
          borderRadius: 6,
          padding: '8px 16px',
          fontWeight: 'bold',
          fontSize: 16,
          cursor: unsaved ? 'pointer' : 'not-allowed',
          marginBottom: 12,
          transition: 'background 0.2s'
        }}
        disabled={!unsaved}
      >
        Save
      </button>
      {saveMessage && (
        <div style={{
          color: 'green',
          background: '#e7ffe7',
          borderRadius: 6,
          padding: '7px 0',
          marginBottom: 12,
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          {saveMessage}
        </div>
      )}
      <ul style={{padding: 0}}>
        {todos.map((todo, index) => (
          <li
            key={index}
            style={{
              marginBottom: 10,
              listStyle: 'none',
              background: todo.done ? '#f0f0f0' : '#fafcff',
              color: todo.done ? '#aaa' : '#222',
              textDecoration: todo.done ? 'line-through' : 'none',
              padding: '8px 12px',
              borderRadius: 6,
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center'
            }}
            onClick={() => handleToggleDone(index)}
            title="Click to mark as done/undone"
          >
            {editIndex === index ? (
              <>
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  style={{
                    marginRight: 8,
                    padding: '4px 8px',
                    borderRadius: 6,
                    border: '1px solid #ccc',
                    fontSize: 15,
                  }}
                />
                <input
                  type="datetime-local"
                  value={editDue}
                  onChange={e => setEditDue(e.target.value)}
                  style={{
                    marginRight: 8,
                    padding: '4px 8px',
                    borderRadius: 6,
                    border: '1px solid #ccc',
                    fontSize: 15,
                  }}
                />
                <button onClick={e => {e.stopPropagation(); handleSaveEdit();}} style={{
                  marginRight: 4,
                  backgroundColor: '#ffc107',
                  color: '#333',
                  border: 'none',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>Save</button>
                <button onClick={e => { e.stopPropagation(); handleCancelEdit();}} style={{
                  backgroundColor: '#eee',
                  color: '#333',
                  border: 'none',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{flex: 1}}>
                  {todo.text}
                  {todo.due &&
                    <span style={{
                      fontSize: 13,
                      color: '#007bff',
                      marginLeft: 8,
                      fontWeight: '500'
                    }}>
                      | Due: {new Date(todo.due).toLocaleString()}
                    </span>
                  }
                </span>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleEditTodo(index);
                  }}
                  style={{
                    marginLeft: 12,
                    marginRight: 4,
                    backgroundColor: '#ffa500',
                    color: 'white',
                    border: 'none',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleDeleteTodo(index);
                  }}
                  style={{
                    marginLeft: 4,
                    color: 'white',
                    backgroundColor: '#dc3545',
                    border: 'none',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;