import Navbar from"./component/Header/Navbar"
import Footerbar from "./component/Footer/Footerbar"
import avatar from"./assets/avataaars.svg"

import cabin from"./assets/cabin.png"
import cake from"./assets/cake.png"
import circus from"./assets/circus.png"

import safe from"./assets/safe.png"
import submarine from"./assets/submarine.png"
import game from"./assets/game.png"

import './App.css'
function App()
{
  return<>

  <Navbar/>
    <div className="avatar">
      <img src={avatar} className="imgavatar"/>
      <h1>Start Bootstrap</h1>
      <hr/>
      <h2>Graphic Artist - Web Designer - Illustrator</h2>
    </div>

<div id="portfolio" className="portfolio">
  <h1 >portfolio</h1>
  <hr></hr>
    
    <div className="portfolioimgs">
      <a href="#" className="portfolioimg"><img src={cabin}/></a>
      <a href="#" className="portfolioimg"> <img src={cake}/></a>
      <a href="#" className="portfolioimg"><img src={circus}/>  </a> 
      <a href="#" className="portfolioimg"><img src={game}/></a> 
      <a href="#" className="portfolioimg"><img src={submarine}/></a>
      <a href="#"className="portfolioimg">  <img src={safe}/></a>


    </div>
    </div>


    <div id="about" className="about">
      <h1>about</h1>
      <hr></hr>
      <div className="aboutpara"> 
      <p>Freelancer is a free bootstrap theme created by Start Bootstrap. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
      <p>You can create your own custom avatar for the masthead, change the icon in the dividers, and add your email address to the contact form to make it fully functional!</p>
    </div> 
    <button type="button">free download</button>
    </div>

    <div id="contact"  className="contact">
      <h1>contact us</h1>
    
     <div className="form">
        <input type="text" placeholder="Name"  className="input" required></input>
        <input type="text" placeholder="Email" className="input" required></input>
        <input type="number" placeholder="Phone number" className="input" required></input>
        <textarea placeholder="Message" rows="4" cols="50" className="input" required></textarea>
        <button type="button">send</button>
    </div>
    </div>
  <Footerbar/>

  </>
}
export default App;