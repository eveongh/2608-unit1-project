import {useState} from 'react';
//don't need to import closet items from closetpage, bc it should be in App.jsx
import {Link} from 'react-router';
import AlertModal from '../AlertModal';

//three rows in order: top, bottom, shoes
const rowItems = ['Top', 'Bottom', 'Shoes'];

const OutfitPage = ({items, onAddOutfit}) => {
    const [selected, setSelected] = useState({
        Top:0,
        Bottom:0,
        Shoes:0});
    const [notice, setNotice] = useState(''); //msg after saving an outfit

    //organizing items by category 
    const itemsIn = (category) => items.filter((item) => item.category === category);

    //to show item in the row
    const showItem = (category) => {
        const list = itemsIn(category);
        //if no item for that category is available
        if (list.length === 0) return null;
        return list[selected[category]];
    };

    const handleSaveOutfit = () => {
        const chosen = rowItems.map(showItem).filter(Boolean); 
        onAddOutfit({itemIds: chosen.map((item)=>item.id) }) //this will save just the IDs
        setNotice('Outfit saved');
    }

    //move function
    const moveBy = (category, direction) => {
        const list = itemsIn(category);
       
        if (list.length === 0) return;

        setSelected((prev) => {
            let newIndex = prev[category] + direction; 
            if (newIndex < 0) {
                newIndex = list.length -1; 
            }
            if (newIndex >= list.length){
                newIndex = 0;
            }

            return {
            ...prev, 
            [category]: newIndex,
            };
        });
    }

    if (items.length === 0) {
        return (
        <div>
            <h1>Outfits</h1>
            <p>
                Your closet is empty. Try <Link to='/closet'>adding some items first</Link>
             </p>
        </div>
        );
    }

    return (
        <div>
            <h1>Outfits</h1>
            <div className = "about-card">
            <p>Here you can create outfits from the items you saved. </p>
            </div>
           
            <div>
            <h2>Create</h2>
             <AlertModal message={notice} onClose={()=>setNotice('')}/>

            <div className="create-section">
            {rowItems.map((category) => {
                const item = showItem(category);
                return (
                    <div key={category}> 
                        <h2>{category}</h2>

                        <button type="button" aria-label={`Previous ${category}`} onClick={()=>moveBy(category,-1)}>Button left</button>
                        {item ? (
                        <>
                            <img src = {item.imageSrc} alt = {item.name || item.category} /> 
                            <span>{item.name}</span>
                        </> ) : (
                            <span>Nothing added yet.</span>
                        )}
                        <button type="button" aria-label={`Next ${category}`} onClick={()=>moveBy(category,+1)}>Button right</button>
                    </div>
                )
            })}
            </div>
            
                <div>
                    <button type="button" onClick={handleSaveOutfit}>Save</button> 
                </div> 
            </div>
        </div>
    ) 
}
export default OutfitPage;


//TODO #4: CREATE AN OUTFIT PAGE
    //TODO #4A: This page should pull items from the closet
    //TODO #4B: Users should be able to click on buttons to navigate through closet items. Will need to create rows for which item of the outfit is showing. 
    //TODO #4C: Save outfit feature 