import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HelloWorldHome from './components/helloworld/HelloWorldHome';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HelloWorldHome />} />
        <Route path="/home" element={<HelloWorldHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
