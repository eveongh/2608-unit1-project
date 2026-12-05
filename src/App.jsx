import './App.css';
import {Navigate, Routes, Route} from 'react-router';
import AboutPage from './components/pages/AboutPage';
import ClosetPage from './components/pages/ClosetPage';
import CreatePage from './components/pages/CreatePage';
import HomePage from './components/pages/HomePage';
import Header from './components/Header';
import Footer from './components/Footer';
import {useState, useEffect} from 'react';
import {ITEMS_KEY, OUTFITS_KEY} from 'react';

const loadList = (key) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

function App() {

//Load saved items list once when the app starts
const [items, setItems] = useState(() => loadList(ITEMS_KEY)); //gives us the current value of (items) and a function to change it to (setItems)
const [outfits, setOutfits] = useState(() => loadList(OUTFITS_KEY));

//saves inventory
useEffect(() => { 
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items)); //has to stringify bc local storage can only store text
  localStorage.setItem(OUTFITS_KEY, JSON.stringify(outfits));
}, [items, outfits]);

  return (
    <div>
      <Header />
      <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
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
