import './App.css';
import {Navigate, Routes, Route} from 'react-router';
import AboutPage from './components/pages/AboutPage';
import ClosetPage from './components/pages/ClosetPage';
import CreatePage from './components/pages/CreatePage';
import HomePage from './components/pages/HomePage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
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
