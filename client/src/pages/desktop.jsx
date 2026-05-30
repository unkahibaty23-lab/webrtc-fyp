import{Link, useNavigate} from 'react-router-dom'
import {FaVideo,FaDesktop,FaAddressBook, FaHome} from "react-icons/fa";
import'./desktop.css'
import { useState } from 'react';



function Desktop(){
    return(
       <div className="top-container">
        <div className="navbar">
            <div className="logo"><img src="/RTC-logo.png"alt="logo"width="200"height="60"/></div>
            <div className="menu">
                <Link to="/room"><button className="nav-btn"> <FaVideo size={22}/></button></Link>
             <Link to="/desktop"><button className="nav-btn"> <FaDesktop size={22}/> </button></Link>
             <Link to ="/address"><button className="nav-btn"> <FaAddressBook size={22}/></button></Link>  
           
            </div>
        </div>
       < div className="Div-4">
     <div className="img"><img src="s-screen.png" alt="image"height="370px"width="550px"/></div>
   </div>


</div>

    )
}
export default Desktop;
       