import React from "react";
import profile from '../../Assets/profile.jpg';
import AnchorLink from "react-anchor-link-smooth-scroll";

import './Hero.css';

function Hero(){
    return(
        <div className="hero" id="home">
            <img src={profile} alt="mon profil" />
            <h1> <span>Je suis nguela remy,</span> full stack developer baser  Cameroun</h1>
            <p>
                Résolument tourné
                vers le développement back-end et front-end
                d'applications web et mobile .
                Ma capacité à acquérir rapidement de
                nouvelles compétences techniques et
                ma persévérance me permettent de
                m'intégrer efficacement et de réaliser
                les tâches confiées avec rigueur
            </p>
            <div className="hero-action">
                <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">connect with me</AnchorLink></div>
                <div className="hero-resume">My resume</div>
            </div>
        </div>
    )
}

export default Hero;