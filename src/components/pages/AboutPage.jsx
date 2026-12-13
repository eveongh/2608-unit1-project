const AboutPage = () => {
    return (
        <div>
            <h1>About</h1>
            <div className="aboutpage-card">
            <p>
                <h2>Hello!</h2> This is a project built in React. Use this app to help you organize your closet and create outfits from what you already own. 
            </p>
            <p>
                <h3>What can you do?</h3>
                <ul className="about-list">
                    <li>
                        Save items to your digital closet
                    </li>
                    <li>
                        Browse your saved closet items
                    </li>
                    <li>
                        Create and save outfits from pieces you already own
                    </li>
                    <li>
                        Roll the dice on the homepage for randomized suggestions
                    </li>
                </ul>
            </p>
            <p>
                See my other projects on my <a href="https://github.com/eveongh" target="_blank" rel="noopener noreferrer">GitHub</a>
            </p>
            <div className="signature">
                - Holly 
            </div>
        </div>
        </div>
    ) 
}

export default AboutPage;