import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import App from './App.jsx';
import { Patients } from './pages/Patients';
import { Doctors } from './pages/Doctors';

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(
  <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={<App />}
      />

      <Route
        path="/patients"
        element={<Patients />}
      />

      <Route
        path="/doctors"
        element={<Doctors />}
      />
    </Routes>
  </BrowserRouter>
);