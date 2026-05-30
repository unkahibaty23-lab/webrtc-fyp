import{Link} from 'react-router-dom'
import'./indexpg.css'

function Indexpg(){
return(
<div className="home-container">
        <div className="navbar">
            <div className="logo"><img src="/RTC-logo.png"alt="logo"width="200"height="60"/>
            </div>
        </div>

  <div className="Div-1">
            <div className="content">
                 <p> Discover the powerful capabilities that make webRTC the leading technology for real-time communication on the web.Connect instantly through HD video, Low-latency audio, Live chat, and direct file sharing 
                   all from your browser.It's fast, private and works on any modern browser or device.</p>
                   <Link to="/room"><button>Get started</button></Link></div>
             <div className="img"><img src="/Div-1.png"alt="image"/></div>
             </div>
        
</div>
)
}

export default Indexpg;