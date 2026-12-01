import { useState } from 'react';
import './App.css';
import {NavMenu} from './components/NavMenu';
import {Navigate, Routes, Routes} from 'react-router';
import AboutPage from './components/pages/AboutPage';
import ClosetPage from './components/pages/ClosetPage';
import CreatePage from './components/pages/CreatePage';
import HomePage from './components/pages/HomePage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <>
    {/*TODO #1A: Define router components*/}
    <Routes>
      <Route path="/" element={<HomePage setCurrentPage={setCurrentPage}/>} />
      <Route path="/about" element={<About />} />
      <Route path="/closet" element={<Closet />} />
      <Route path="/create" element={<Create />} />
      <Route path="*" element={<Navigate to="/" />} /> {/*Redirects back to homepage */}
    </Routes>
    </>
  )
}

export default App
