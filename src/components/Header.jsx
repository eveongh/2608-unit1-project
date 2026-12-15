import NavMenu from '../components/NavMenu.jsx';
import hanger_iconv3 from '../assets/hanger_iconv3.png';

const Header = () => {
    return (
        <header>
            <div className="icon">
                  <img  src= {`${import.meta.env.BASE_URL}`{hanger_iconv3}} alt= "app logo" className="app-icon"/>
                    <strong>OOTD</strong>
            </div>
            <NavMenu/> {/*Moved to header bc it's the same on every page.*/}
        </header>
    );
};

export default Header;
