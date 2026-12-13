const AboutPage = () => {
    return (
        <div>
            <h1>About</h1>
            <div className="aboutpage-card">
            <p>
                <h2>Hello!</h2> This is a solo project built in React. Use this app to catalog items from your closet and build outfits from what you already own. 
            </p>
            <p>
                <h3>Future implementations</h3>
                <ul className="about-list">
                    <li>
                        More ways to categorize
                    </li>
                    <li>
                        More ways to tag items
                    </li>
                    <li>
                        Much, much more!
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