import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

import './styles/reset.css';
import './styles/variables.css';
import './styles/typography.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/sections.css';
import './styles/main.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
