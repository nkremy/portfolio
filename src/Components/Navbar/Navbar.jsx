import React, { useRef, useState } from "react";
import './Navbar.css';

import logo from '../../Assets/footer_logo.png';
import underline_icon from '../../Assets/underline.png';
import AnchorLink from "react-anchor-link-smooth-scroll";

import menu_open from '../../Assets/barre_de_menu.png';
import menu_close from '../../Assets/fermer.png';
import assets from '../../Assets/assets.js';
function Navbar (){

    const [menu,setMenu] = useState("home");

    const menuRef= useRef();

    const openMenu = ()=>{
        menuRef.current.style.right="0"
    }
    
    const closeMenu = ()=>{
        menuRef.current.style.right="-350px"
    }

    return (
        <div className="navbar">
            <img src={logo} alt="" height={60}/>
            <img src={assets.menu_icon_dark} onClick={openMenu} alt="" height={60} className="nav-mob-open"/>
            <ul  ref={menuRef} className="nav-menu">
                <img src={assets.close_icon} onClick={closeMenu} alt="" height={60} className="nav-mob-close" />
                <li><AnchorLink className="anchor-link" onClick={closeMenu}   href="#home"><p onClick={()=>setMenu("home")}>Home</p>{menu==="home"? <img src={underline_icon} width={20} alt=""  /> : <></> }</AnchorLink></li>
                <li><AnchorLink className="anchor-link" onClick={closeMenu}  offset={50} href="#about"><p onClick={()=>setMenu("about")}>About me</p>{menu==="about"? <img src={underline_icon} width={20} alt=""  /> : <></> }</AnchorLink></li>
                <li><AnchorLink className="anchor-link" onClick={closeMenu}  offset={50} href="#services"><p onClick={()=>setMenu("services")}>Services</p>{menu==="services"? <img src={underline_icon} width={20} alt=""  /> : <></> }</AnchorLink></li>
                <li><AnchorLink className="anchor-link" onClick={closeMenu}  offset={50} href="#work"><p onClick={()=>setMenu("work")}>PortFolio</p>{menu==="work"? <img src={underline_icon} width={20} alt=""  /> : <></> }</AnchorLink></li>
                <li><AnchorLink className="anchor-link" onClick={closeMenu}  offset={50} href="#contact"><p onClick={()=>setMenu("contact")}>Contact</p>{menu==="contact"? <img src={underline_icon} width={20} alt=""  /> : <></> }</AnchorLink></li>
            </ul>
            <div className="nav-connect"> 
                <AnchorLink className="anchor-link" offset={50} href="#contact">connect with me</AnchorLink>
            </div>
        </div>
    )
}

export default Navbar