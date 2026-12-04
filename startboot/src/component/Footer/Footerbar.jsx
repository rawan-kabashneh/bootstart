import twitter from './../../assets/twitter.svg'
import facebook from './../../assets/facebook.svg'
import linkedin from './../../assets/linkedin.svg'
import web from './../../assets/web.svg'
import './Footer.css'

function Footerbar()
{
    return <footer className="footer">
      <div className="locaion">
        <h1>location</h1>
        <p>2215 john daniel drive <br/>clark,MO 65243</p>
      </div>
     
      <div className="link">
        <h1>around the web</h1>
        <div className="imglink">
        <img src={twitter}/>
        <img src={facebook}/>
        <img src={linkedin}/>
        <img src={web}/>
      </div></div>

      <div>
        <h1>about freelancer</h1>
        <p>Freelance is a free to use, MIT licensed Bootstrap theme created by 
        <a href="#" className="SBootstrap"> Start Bootstrap.</a></p>
      </div>
    </footer>
}
export default Footerbar;