import {Link} from 'react-router';

//TODO #1B: Import links from react router and create NavMenu
const NavMenu = ({setCurrentPage})=>{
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
                    <Link to="/create">Create</Link>
                </li>
            </ul>
        </nav>
    )}

export default NavMenu;