import {useState} from 'react';
import ClosetForm from "../ClosetForm";

const ClosetPage = ({items, onAddItem, onDeleteItem}) => {
    const [notice, setNotice] = useState('');
    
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

    return (
        <div>
            <h1>My Closet</h1>

          <label>Search: </label>
          <input type="text" id="searchbar"/>
          <button>Search</button>

            <h2>Your items</h2>
            {items.length ===0?(
                <p> Your closet is empty. Add your first item.</p>
            ):(
                <ul className="item-grid">
                    {items.map((item)=>(
                        <li key={items.id} className="item-list">
                             {item.imageSrc && <img src={item.imageSrc} alt = {item.name || item.category} />}
                            <strong>{item.name || item.category}</strong>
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
