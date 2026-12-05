import prolfie from "./Kawaii React Duckling Avatar.png";


function ProfileCard(){

    return(
        <div className="card-container">
            <div className="card">
                <div className="profile">
                    <img src={prolfie} alt="profile" />
                </div>
                <div className="informations">
                    <h2 className="name">Roghaye Mohammadi</h2>
                    <h3 className="job"><i className="fa-solid fa-code"></i> Front-End Developer</h3>
                    <p className="describtions">Turning ideas into beautiful web expreinces</p>
                </div>
                </div>
                <hr />
                <div className="skills">
                    <h2 className="skill"> <i className="fa-solid fa-star"></i> Skill</h2>
                    <div className="skills-card">
                        <div className="skill-card"><i className="fa-brands fa-react"></i> React</div>
                        <div className="skill-card"><i className="fa-brands fa-html5"></i> HTML5</div>
                        <div className="skill-card"><i className="fa-brands fa-css3-alt"></i> CSS3</div>
                        <div className="skill-card"><i className="fa-brands fa-js"></i> JavaScript</div>
                    </div>
                </div>
                <div className="buttons">
                    <button className="github"  href="https://github.com/roghayem" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i> GitHub</button>
                    <button className="protfolio" href="https://roghayeh-mohammadi.netlify.app" target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-globe"></i> My Portfolio</button>
                </div>
            </div>
    
    );
}
export default ProfileCard