import githubIcon from '../assets/GitHub_Invertocat_Black.png'

const Footer = () => {
    return (
        <footer>
            <div>
                <a 
                href = "https://github.com/eveongh"
                target="_blank"
                rel="noopener noreferrer"
                >
                    <img
                     src= {`${import.meta.env.BASE_URL}`{githubIcon}}
                    alt= "GitHub"
                    width = "20"
                    height = "20"
                    />
                    GitHub
                </a>
            </div>
        </footer>
    );
};

export default Footer;
