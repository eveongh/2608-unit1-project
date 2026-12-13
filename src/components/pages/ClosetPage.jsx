import {useState} from 'react';
import ClosetForm from "../ClosetForm";
import SearchBar from '../SearchBar';
import AlertModal from '../AlertModal';
import PageIntro from '../PageIntro';

const ClosetPage = ({items, onAddItem, onDeleteItem}) => {
    const [notice, setNotice] = useState('');
    const [search, setSearch] = useState('');

    //confirmation msg that user upload was successful 
    const handleSave= (fields) => {
        onAddItem(fields);
        setNotice(`Added new item to your closet.`);
    };

    //delete
    const handleDelete = (item) => {
        onDeleteItem(item.id);
        setNotice(`Deleted item from your closet`);
    };

    //filter searches
    const filteredItems=items.filter((item)=> {
        const text = (item.name +""+item.category).toLowerCase();
        return text.includes(search.toLowerCase());
    });

    return (
        <div>
            <h1 id="closet-top">Closet</h1>
                <div>
                <PageIntro text="Here you can upload and save items from your closet"/>
                </div>

            {/*SearchBar component*/}
            <SearchBar onSearch={setSearch} />

            <a href="#add-item" className="btn">Create new</a>

        <div>
             <h2>Your items</h2>
            <AlertModal message={notice} onClose={()=>setNotice('')}/>
            {items.length===0 &&
                <p>Your closet is empty. Add your first item.</p>
            }
            {items.length>0 && (
                <ul className="item-grid">
                    {filteredItems.map((item) => (
                        <li key={item.id} className="item-list">
                            <img src={item.imageSrc} 
                            alt={item.name || item.category} 
                            />

                            <div className="item-desc">
                            <p id="item-name">{item.name}</p>
                            <p id="item-category">{item.category}</p>
                            </div>

                            <button type="button" className="btn" onClick={()=> handleDelete(item)}>Delete</button>

                        </li>
                    ))}
                </ul>
            )}
        </div>

        <div className="closet-form" id="add-item">
            <ClosetForm onSave={handleSave} />
        </div>
            <div>
                <a href="#closet-top" className="btn">Back to top</a>
            </div>
        </div>
    ); 
};

export default ClosetPage;
