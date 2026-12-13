import {useState} from 'react'; //where outfits will get imported from App.jsx
import {Link} from 'react-router';

const HomePage = ({items, outfits}) => {

//only keeps outfits that still have at least one item saved in the closet
const savedOutfits = outfits.filter((outfit) =>
  (outfit.itemIds || []).some((id) => items.some((item) => item.id === id))
);

//randomize outfit on refresh
const [index, setIndex] = useState(()=>Math.floor(Math.random()*savedOutfits.length));

//in case there's nothing to show yet
if (savedOutfits.length === 0) {
    return (
        <div> 
            <h1>Home</h1>
            <div className = "about-card">
                <p>Here you can view outfits you created.</p>
            </div>
            <p>Nothing's saved yet. Try <Link to="/outfits"> making something first.</Link></p>
        </div>
    )
}

// pick from filtered list. the ? : is a backup guard for an empty list.
const outfit = savedOutfits.length > 0 ? savedOutfits[index % savedOutfits.length] : null;
const outfitItems = (outfit?.itemIds || []).map((id)=>items.find((item)=>item.id ===id)).filter(Boolean);

//for prev and next buttons
const previousOutfit =()=> {
    setIndex((prev)=>
    prev===0?savedOutfits.length-1:prev-1);
}

const nextOutfit =()=>{
    setIndex((prev)=>(prev+1)%savedOutfits.length)
}

    return (
    <div>
        <h1>Home</h1>
        <div className = "about-card">
        <p>Here you can view outfits you created.</p>
        </div>
        {/*carousel*/}
        <div className="outfit-carousel">
            <ul className="outfit-list">
                <button type="button" onClick={previousOutfit} className="home-nav">Prev</button>
                {outfitItems.map((item)=> (
                    <li key={item.id} className="item-card">
                        <img src={item.imageSrc} alt={item.name || item.category}/>
                        <span>{item.name}</span>
                    </li>
                ))}
                <button type="button" onClick={nextOutfit} className="home-nav">Next</button>
            </ul>
        </div>
    s</div>
    ) 
}

export default HomePage;

//TODO #5: Homepage
    //TODO #5A: Display outfits (randomized)
    //TODO #5B: Arrow buttons to navigate between saved outfits
    //FIX #5A: Need to add limit. It goes on forever without it. 