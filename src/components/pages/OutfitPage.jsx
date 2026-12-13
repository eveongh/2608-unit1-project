import {useState} from 'react';
//don't need to import closet items from closetpage, bc it should be in App.jsx
import {Link} from 'react-router';
import AlertModal from '../AlertModal';

//three rows in order: top, bottom, shoes
const rowItems = ['Top', 'Bottom', 'Shoes'];

const OutfitPage = ({items, onAddOutfit}) => {
    //which item number each row is showing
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
        //colects the id of item showing in each row
        const itemIds=[];
        for(let i=0;i<rowItems.length;i++){
            const item = showItem(rowItems[i]);
            if (item) {
                itemIds.push(item.id);
            }
        }
        if (itemIds.length <3) {
            setNotice ('Please add more items');
            return;
        }
        onAddOutfit(itemIds); //this will save just the IDs
        setNotice('Outfit saved');
    };

    //move left (-1) or right (1) in one row
    const moveBy = (category, direction) => {
        const list = itemsIn(category);
        if (list.length === 0) return;

            let newIndex = selected[category] + direction;
            //go back around the other end 
            if (newIndex < 0) {
                newIndex = list.length -1; 
            }
            if (newIndex >= list.length){
                newIndex = 0;
            }

        const newSelected = {
            Top: selected.Top,
            Bottom: selected.Bottom,
            Shoes: selected.Shoes,
        };
        newSelected[category]=newIndex;
        setSelected(newSelected);
    };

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
                        <h3>{category}</h3>

                        <button type="button" aria-label={`Previous ${category}`} onClick={()=>moveBy(category,-1)}className="btn">Button left</button>
                       
                        {item && <img src={item.imageSrc} alt={item.name || item.category} />}
                        {item && <span>{item.name}</span>}
                        {!item && <span>Nothing added yet</span>}

                        <button type="button" aria-label={`Next ${category}`} onClick={()=>moveBy(category,+1)}className="btn">Button right</button>
                    </div>
                );
            })}
            </div>
            
                <div>
                    <button type="button" onClick={handleSaveOutfit}className="btn">Save</button> 
                </div> 
            </div>
        </div>
    );
};

export default OutfitPage;
