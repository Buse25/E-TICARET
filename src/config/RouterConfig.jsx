import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home.jsx'; // ← Home’u BURADAN import ediyoruz

import Sepette from '../components/Sepette.jsx';

export default function RouterConfig() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Sepette />} />
      </Routes>
   
  );
}
