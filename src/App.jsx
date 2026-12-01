import { useState } from 'react'
import './App.css'
import {NavMenu} from './components/NavMenu'
import {Navigate, Routes} from 'react-router';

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
