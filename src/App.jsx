import { useState } from 'react';
import './App.css';
import NavMenu from './components/NavMenu';
import {Navigate, Routes, Route} from 'react-router';
import AboutPage from './components/pages/AboutPage';
import ClosetPage from './components/pages/ClosetPage';
import CreatePage from './components/pages/CreatePage';
import HomePage from './components/pages/HomePage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div>
      <Header />
      <main>
      <NavMenu setCurrentPage={setCurrentPage} />
      <Routes>
        <Route path="/" element={<HomePage setCurrentPage={setCurrentPage}/>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/closet" element={<ClosetPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="*" element={<Navigate to="/" />} /> {/*Redirects back to homepage */}
      </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

//TODO#1: Navbar
  //TODO #1A: Define router components
  //TODO #1B: Create pages 
  //TODO #1C: Import pages
  //TODO #1D: BrowserRouter
  //TODO #1B: Import links from react router and create NavMenu

//TODO#2: Header, main, footer (unstyled)
  //TODO #2A: Set up header. This should be the title of the app that will show on every page.
  //TODO #2B: Set up footer. Here we can put the copyright. 
  //TODO #2C: Set up main. 
