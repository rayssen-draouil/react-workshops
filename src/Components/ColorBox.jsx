import { useState } from 'react';
import './style.css';

function ColorBox({ initialColor = '#ff5733', colorOptions = [] }) {
  const [color, setColor] = useState(initialColor);

  const randomHex = () => {
    return ('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  };

  const handleChange = () => {
    if (Array.isArray(colorOptions) && colorOptions.length > 0) {
      const idx = Math.floor(Math.random() * colorOptions.length);
      setColor(colorOptions[idx]);
    } else {
      setColor(randomHex());
    }
  };

  return (
    <div style={{ display: 'inline-block', textAlign: 'center', margin: '12px' }}>
      <div className="color-box" style={{ backgroundColor: color }} />
      <div style={{ marginTop: '8px' }}>
        <button className="color-btn" onClick={handleChange}>Changer de couleur</button>
      </div>
    </div>
  );
}

export default ColorBox;
