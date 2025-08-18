import React from "react";
import "./About.css";
import theme_pattern from '../../Assets/theme_pattern.jpg';
import profile_img from '../../Assets/profile.jpg';

function About(){
    return (
        <div className="about" id="about">
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_pattern} alt="" width={100} height={20} />
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>
                            Étudiant en premier année cycle
                            BTS au Cameroun, passionné par
                            l'informatique et résolument tourné
                            vers le développement back-end
                            d'applications web, mobile et PC.
                        </p>
                        <p>Résolument tourné vers le développement back-end et front-end d'applications web et mobile . Ma capacité à acquérir rapidement de nouvelles compétences techniques et ma persévérance me permettent de m'intégrer efficacement et de réaliser les tâches confiées avec rigueur</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill">
                            <p> HTML & CSS</p><hr style={{width:"50%"}} />
                        </div>
                        <div className="about-skill">
                            <p> React js</p><hr style={{width:"70%"}} />
                        </div>
                        <div className="about-skill">
                            <p>JavaScript</p><hr style={{width:"60%"}} />
                        </div>
                        <div className="about-skill">
                            <p>Spring boot</p><hr style={{width:"50%"}} />
                        </div>
                         <div className="about-skill">
                            <p>SQL</p><hr style={{width:"80%"}} />
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>90+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>15+</h1>
                    <p>HAPPY CLIENTS</p>
                </div>
            </div>
        </div>
    )
}
export default About;