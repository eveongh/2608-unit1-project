import {Link} from 'react-router';

const NavMenu = ( )=>{
    return(
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/closet">Closet</Link>
                </li>
                <li>
                    <Link to="/outfits">Outfits</Link>
                </li>
            </ul>
        </nav>
    )}

export default NavMenu;