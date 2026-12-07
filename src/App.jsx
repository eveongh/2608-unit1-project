import './App.css';
import {Navigate, Routes, Route} from 'react-router';
import AboutPage from './components/pages/AboutPage';
import ClosetPage from './components/pages/ClosetPage';
import OutfitPage from './components/pages/OutfitPage';
import HomePage from './components/pages/HomePage';
import Header from './components/Header';
import Footer from './components/Footer';
import {useState, useEffect} from 'react';
import {ITEMS_KEY, OUTFITS_KEY} from './shared.js';

//read the saved items in closet.. if broken or missing return blank
const loadList = (key) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

function App() {

//load saved items list once when the app starts
const [items, setItems] = useState(() => loadList(ITEMS_KEY)); //gives us the current value of (items) and a function to change it to (setItems)
const [outfits, setOutfits] = useState(()=> loadList(OUTFITS_KEY));
const [storageError, setStorageError] = useState('');

//after items or outfits change, copy to localStorage
useEffect(() => {
  try {
    localStorage.setItem(ITEMS_KEY,JSON.stringify(items));
    localStorage.setItem(OUTFITS_KEY, JSON.stringify(outfits));
  } catch (error) {
    console.error(error);
    //line below tells ESLint to ignore this error on the next line. error is allowed inside useEffect without flagging it. 
    // eslint-disable-next-line react-hooks/set-state-in-effect 
    setStorageError('Browser is full. Please remove some items to make space.')
  }
}, [items, outfits]);

 //this clears storage
  const addItem = (fields) => {
    setStorageError('');
  //crypto.randomUUID() creates a unique ID (random number generator)
    setItems((prev) => [...prev, { ...fields, id: crypto.randomUUID() }]);
  };

  //this updates the item
  const updateItem = (id, fields) => {
    setStorageError('');
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...fields } : item)));
  };

  //this deletes items from closet
  const deleteItem = (id) => {
    setStorageError('');
    setItems((prev) => prev.filter((item) => item.id !== id)); //keep everything except this

    setOutfits((prev) => 
    prev.map((outfit) => ({
      ...outfit,
      itemIds: (outfit.itemIds || []).filter((itemId)=> itemId !== id),
    }))
  );
};

  //this adds outfits
  const addOutfit = (fields) => {
    setStorageError('');
    setOutfits((prev) => [...prev, { ...fields, id: crypto.randomUUID() }]);
  };

  //this deletes outfits 
  const deleteOutfit = (id) => {
    setStorageError('');
    setOutfits((prev) => prev.filter((outfit) => outfit.id !== id));
  };

  return (
    <div>
      <Header />
      <main>
      {storageError &&  <p role="alert">{storageError}</p>}
      <Routes>
        <Route path="/" element={<HomePage items={items} outfits={outfits}/>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/closet" element={<ClosetPage 
        //giving functions to pages
          items={items}
          outfits={outfits}
          onAddItem={addItem}
          onUpdateItem={updateItem}
          onDeleteItem={deleteItem}
          onDeleteOutfit={deleteOutfit}/>} />
        <Route path="/Outfits" element={<OutfitPage 
          items={items}
          onAddOutfit={addOutfit}/>} />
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
