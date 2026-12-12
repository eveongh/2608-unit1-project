import githubIcon from '../assets/GitHub_Invertocat_Black.png'

const Footer = () => {
    return (
        <footer>
            <div>
                <a 
                href = "https://github.com/evenongh"
                target="_blank"
                rel="noopener noreffer"
                >
                    <img
                    src={githubIcon}
                    alt= "GitHub"
                    width = "20"
                    height = "20"
                    />
                     My GitHub
                </a>
            </div>
        </footer>
    );
};

export default Footer;
