import {useState} from 'react';
import NavMenu from '../components/NavMenu.jsx';

const Header = () => {
    return (
        <header>
            <div>
              <strong>Closet App</strong>  
            </div>
            <NavMenu/> {/*Moved to header bc it's the same on every page.*/}
        </header>
    );
};

export default Header;
