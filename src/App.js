import './App.css';
import {supabase} from "./Api/supabaseClient";
import { useEffect, useState } from 'react';
//Router
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StartPage from "./pages/StartPage";
//Новый текстовый коммит
export default function App() {

  return (
    <Router>
        <Routes>
            <Route path="/" element={<StartPage/>} />
            <div></div>
            <Route path="/home" element={<HomePage/>} />
        </Routes>
    </Router>
  );
}

