import React, { useState } from 'react';
import './style.css';

function NotesManager({ initialNotes = [] }) {
  const [notes, setNotes] = useState(Array.isArray(initialNotes) ? initialNotes.slice() : []);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const addNote = () => {
    const value = parseFloat(input);
    if (Number.isNaN(value)) {
      setError('Entrez un nombre valide');
      return;
    }
    if (value < 0 || value > 20) {
      setError('La note doit être comprise entre 0 et 20');
      return;
    }
    setNotes(prev => [...prev, value]);
    setInput('');
    setError('');
  };

  const removeAt = (index) => {
    setNotes(prev => prev.filter((_, i) => i !== index));
  };

  const average = () => {
    if (notes.length === 0) return 0;
    const sum = notes.reduce((a, b) => a + b, 0);
    return +(sum / notes.length).toFixed(2);
  };

  return (
    <div className="notes-manager">
      <h3>Gestionnaire de notes</h3>
      <div className="notes-controls">
        <input
          className="notes-input"
          type="number"
          step="0.1"
          min="0"
          max="20"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ajouter une note (0-20)"
        />
        <button className="notes-add" onClick={addNote}>Ajouter</button>
      </div>
      {error && <div className="notes-error">{error}</div>}

      <div className="notes-list">
        {notes.length === 0 ? (
          <p>Aucune note</p>
        ) : (
          <ul>
            {notes.map((n, idx) => (
              <li key={idx}>
                <span className="note-value">{n}</span>
                <button className="note-delete" onClick={() => removeAt(idx)}>Supprimer</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="notes-average">Moyenne: <strong>{average()}</strong></div>
    </div>
  );
}

export default NotesManager;
