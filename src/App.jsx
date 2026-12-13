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
    if (Array.isArray(saved)) return saved;
  } catch {
    return [];
  }
};

function App() {
//load saved items list once when the app starts
const [items, setItems] = useState(() => loadList(ITEMS_KEY)); //gives the current value of (items) and a function to change it to (setItems)
const [outfits, setOutfits] = useState(()=> loadList(OUTFITS_KEY));

//saves outfits to localStorage
useEffect(() => {
  localStorage.setItem(OUTFITS_KEY, JSON.stringify(outfits));
}, [outfits]);

//attaching name, ID, categ, image to new item
  const addItem = (fields) => {
    const newItem = {
      name: fields.name, 
      category: fields.category, 
      imageSrc: fields.imageSrc,
      id: crypto.randomUUID(), //gives a random ID #
    }
    
    //copy old items into new list
    const newItems=[];
    for (let i=0 ; i < items.length ; i++) {
      newItems.push(items[i]);
    }

    //new items added to the end of the list
    newItems.push(newItem);
    setItems(newItems);
  }

  //this updates the item
  const updateItem = (id, fields) => {
    setStorageError('');
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...fields } : item)));
  };

  //function to delete items from the closet 
  const deleteItem = (id) => {
    //.filter() goes through every item in the existing array, only keeps the items that do not match the ID we are trying to delete
    setItems(items.filter((item) => item.id !==id)); 
  };

//saves outfits to a list when this is activated 
const addOutfit = (itemIds) => {
  const newOutfit = {
    id:crypto.randomUUID(), 
    itemIds: itemIds,
  };
  const newOutfits=[];
  for (let i=0 ; i < outfits.length ; i++) {
    newOutfits.push(outfits[i]);
  }

  newOutfits.push(newOutfit); 
  setOutfits(newOutfit);
}

  
  return (
    <div>
      <Header />
      <main>
      <Routes>
        <Route path="/" element={<HomePage items={items} outfits={outfits}/>} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/closet" element={<ClosetPage 
        //app.jsx passing props to closetpage.jsx 
          items={items} //list of items
          onAddItem={addItem} //function when form is submitted
          onDeleteItem={deleteItem}/>} //function when button is clicked 
          /> 
        <Route path="/outfits" element={<OutfitPage 
          items={items} //passes list to outfits page too
          onAddOutfit={addOutfit}/>}  //function when outfit saved... to new list
          />
        <Route path="*" element={<Navigate to="/" />} /> {/*Redirects back to homepage */}
      </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
