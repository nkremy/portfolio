import React from 'react';
import './Services.css';

import Services_Data from '../../Assets/services_data.js'
import theme_pattern from '../../Assets/theme_pattern.jpg';
import arrow_icon from "../../Assets/logo.png";

export function Services(){
    return(
        <div className='services' id='services'>
            <div className="services-title">
                <h1>Mes Services</h1>
                <img src={theme_pattern} alt="" width={100} height={20} />
            </div>
            <div className="services-container">
                {Services_Data.map((service,index)=>{
                    return <div key={index} className="services-format">
                            <h3>{service.s_no}</h3>
                            <h2>{service.s_name}</h2>
                            <p>{service.s_desc}</p>
                            <div className="services-readmore">
                                <p>Read More</p>
                                <img src={arrow_icon} alt="" height={20} />
                            </div>
                    </div>
                })}
            </div>
        </div>
    )
}