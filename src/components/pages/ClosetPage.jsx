import {useState} from 'react';
import ClosetForm from "../ClosetForm";

const ClosetPage = ({items, onAddItem, onDeleteItem}) => {
    const [notice, setNotice] = useState('');
    const [query, setQuery] = useState('');
    const [search,setSearch] = useState('');
    
    //confirmation msg that user upload was successful 
    const handleSave= (fields) => {
        onAddItem(fields);
        setNotice(`Added "${fields.name || fields.category}" to your closet.`);
    };

    //delete
    const handleDelete = (item) => {
        onDeleteItem(item.id);
        setNotice(`Deleted ${item.name||item.category}`);
    }

    //needs to filter search results
    const filteredItems = items.filter((item) =>
    `${item.name ||''} ${item.category ||''}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    //handle search for search button to work
    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(query);
    }

    const handleClear = () =>{
        setQuery('');
        setSearch('');
    }

    return (
        <div>
            <h1>My Closet</h1>

        <form onSubmit={handleSearch}>
            <label>Search:</label>
            <input 
            type="text"
            id="searchbar"
            value={query}
            onChange={(e)=>setQuery(e.target.value)} />
            <button type="submit">Search</button>
            <button type="button" onClick={handleClear}>Clear</button>
        </form>

            <h2>Your items</h2>
            {items.length ===0?(
                <p> Your closet is empty. Add your first item.</p>
            ):(
                <ul className="item-grid">
                    {filteredItems.map((item)=>(
                        <li key={item.id} className="item-list">
                             {item.imageSrc && <img src={item.imageSrc} alt = {item.name || item.category} />}
                            <strong>{item.name}</strong>
                            <p>{item.category}</p>
                            <button type="button" onClick={() => handleDelete(item)}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}

            <ClosetForm onSave={handleSave} />
            {notice && <p role="status">{notice}</p>}

        </div>
    ); 
};

export default ClosetPage;

//TODO #3: CLOSET PAGE
    //TODO #3A: Create a form to add clothing items
    //TODO #3B: Make it so whatever is uploaded to the form displays on this page
    //TODO #3C: Add navigation arrows
    //TODO #3C: Add search and filtering 
    //TODO #3D: Add JS validation to form so users can only upload images! 
