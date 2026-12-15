import {useState} from 'react';
import {Link} from 'react-router';
import randomize_icon from '../../assets/randomize_icon.png';
import PageIntro from '../PageIntro';

const HomePage = ({items, outfits}) => {

    //starts on the first saved outfit
    const [index,setIndex] = useState(0);

    //only keeps outfits that meet requirements
    const savedOutfits = [];

    for (let i=0; i<outfits.length;i++){
        const outfit=outfits[i];
        const ids=outfit.itemIds || [];

        let hasTop=false;
        let hasBottom=false;
        let hasShoes= false;

        //look up each id in the closet
        for (let j=0;j<ids.length;j++) {
            const id=ids[j];

            for (let k=0;k<items.length;k++) {
                if (items[k].id ===id) {
                    if (items[k].category==='Top') hasTop=true;
                    if (items[k].category==='Bottom') hasBottom=true;
                    if (items[k].category ==='Shoes') hasShoes=true;
                }
            }
        }

        //only save if all three were found
        if (hasTop && hasBottom && hasShoes) {
            savedOutfits.push(outfit);
        }
    }

    //randomize button picks a new outfit
    const handleRandomize = () => {
        setIndex(Math.floor(Math.random()*savedOutfits.length));
    };

    //in case there's nothing yet
    if (savedOutfits.length===0) {
        return (
            <div>
                <h1>Home</h1>
                <div>
                   <PageIntro text="Here you can view outfits you created."/>
                </div>
                <p>Nothing's here. Try <Link to="/outfits">making something first</Link></p>
            </div>
        );
    }

    //% keeps index in range if an outfit gets deleted
    const outfit=savedOutfits[index % savedOutfits.length];
    const ids=outfit.itemIds || [];

    //get the actual items for this outfit
    const outfitItems=[];
    for (let i=0; i<ids.length;i++) {
        for (let j=0; j<items.length;j++) {
            if (items[j].id===ids[i]) {
                outfitItems.push(items[j]);
            }
        }
    }

    return (
        <div>
            <h1>Home</h1>
            <div className="about-card">
                <p>Here you can view outfits you created</p>
            </div>
            <button type="button" onClick={handleRandomize} className="randomize-btn">
                <img src= {`${import.meta.env.BASE_URL}`{randomize_icon}} alt="Randomize outfit"/>
            </button>
            <ul className="outfit-list">
                {outfitItems.map((item)=>(
                    <li key={item.id} className="item-card">
                        <img src={item.imageSrc} alt={item.name || item.category}/>
                        <span>{item.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HomePage;