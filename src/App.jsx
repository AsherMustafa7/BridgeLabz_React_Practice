import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/home/home';
import PayrollForm from './components/payroll-form/payroll-form';
import HelloWorldHome from './components/helloworld/HelloWorldHome';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/payroll-form" element={<PayrollForm />} />
        <Route path="/payroll-form/:id" element={<PayrollForm />} />
        <Route path="/helloworld" element={<HelloWorldHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
