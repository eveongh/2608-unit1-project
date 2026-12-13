//reusable component for about page messages
const PageIntro = ({text}) => {
    return (
        <div className="about-card">
            <p>{text}</p>
        </div>
    );
};


export default PageIntro;