// src/index.js (veya main.jsx)
import React from 'react';
import ReactDOM from 'react-dom/client'; // ← DOM büyük harf

import { Provider } from 'react-redux';
import { store } from './redux/store';   // dosya uzantısı .js ise .js yazmana gerek yok
import App from './App';                 // App.js ise .jsx yazma
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // StrictMode opsiyonel; istersen kaldırabilirsin
 
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      
    </Provider>
  
);
