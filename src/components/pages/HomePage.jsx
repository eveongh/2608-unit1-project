import {useState} from 'react'; //where outfits will get imported from App.jsx
import {Link} from 'react-router';

const HomePage = ({items, outfits}) => {
//randomize outfit
const [index, setIndex] = useState(()=>Math.floor(Math.random()*outfits.length));

//in case there's nothing to show yet
if (outfits.length ===0) {
    return (
        <div> 
            {/* Need to fix: does not show this message, despite not having anything*/}
            <h1>Home</h1>
            <p>Nothing's saved yet. Try <Link to="/outfit">adding something</Link> first.</p>
        </div>
    )
}

const outfit = outfits[index  % outfits.length];
const outfitItems = outfit.itemIds.map((id)=>items.find((item)=>item.id ===id)).filter(Boolean);

const previousOutfit =()=> {
    setIndex((prev)=>
    prev===0?outfits.length-1:prev-1);
}

const nextOutfit =()=>{
    setIndex((prev)=>(prev+1)%outfits.length)
}

    return (
        <div>
            <h1>Welcome</h1>
            <p>Placeholder text</p>

        <div className="outfit-carousel">
            <ul className="outfit-list">
                <button type="button" onClick={previousOutfit} className="home-nav">Prev</button>
                {outfitItems.map((item)=> (
                    <li key={item.id} className="item-card">
                        <img src={item.imageSrc} alt={item.name || item.category}/>
                        <span>{item.name || item.category}</span>
                    </li>
                ))}
                <button type="button" onClick={nextOutfit} className="home-nav">Next</button>
            </ul>
        </div>
        </div>
    ) 
}

export default HomePage;

//TODO #5: Homepage
    //TODO #5A: Display outfits (randomized)
    //TODO #5B: Arrow buttons to navigate between saved outfits (up to 3 recs)
    //FIX #5A: Need to add limit. It goes on forever without it. 