import {useState} from 'react'; //where outfits will get imported from App.jsx
import {Link} from 'react-router';

const HomePage = ({items, outfits}) => {
//randomize outfit
const [index, setIndex] = useState(()=>Math.floor(Math.random()*outfits.length));

//in case there's nothing to show yet
if (outfits.length ===0) {
    return (
        <div> 
            <h1>Today's recommendation</h1>
            <p>Nothing's saved yet. Try <Link to="/outfit">adding something</Link> first.</p>
        </div>
    )
}

const outfit = outfits[index  % outfits.length];
const outfitItems = outfit.itemIds.map((id)=>items.find((item)=>item.id ===id)).filter(Boolean);

    return (
        <div>
            <h1>Today's recommendation</h1>
            <p>Placeholder text</p>

            <ul>
                <button type="button" onClick={()=>moveBy(category,+1)}>Placeholder button</button>
                {outfitItems.map((item)=> (
                    <li key={item.id}>
                        <img src={item.imageSrc} alt={item.name || item.category}/>
                        <span>{item.name || item.category}</span>
                    </li>
                ))}
                <button type="button" onClick={()=>moveBy(category,-1)}>Placeholder button</button>
            </ul>
        </div>
    ) 
}

export default HomePage;

//TODO #5: Homepage
    //TODO #5A: Display outfits (randomized)
    //TODO #5B: Arrow buttons to navigate between saved outfits (up to 3 recs)
    //TODO #5C: Randomize button
    //TODO #5D (OPT): Weather? 