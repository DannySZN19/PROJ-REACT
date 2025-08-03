import V from '../../assets/last logo.png'
import './Footer.css'
import ST from '../../assets/x.png'
import TS from '../../assets/fb.png'
import PI from '../../assets/ig.png'
import IP from '../../assets/linked-in.png'

const Footer = () => {

    return (
        <div className='Footer'>

            <div className="upgrade">
                <img src={V} alt="" />
            </div>
            <br />
            <br />
            <br />
            <div className="text8">
                <p>Personal </p>
                <p> Loan </p> 
                <p> One Card</p> 
                <p> Savings </p>
                <p>  Checking </p>
                <p> Contact </p> 
                <p> Help </p>  
                 <p>Support</p>
            </div>
            <br />
            <br />
            <div className="cons">
                <img src={ST} alt="" />
                <img src={TS} alt="" />
                <img src={PI} alt="" />
                <img src={IP} alt="" />
            </div>
            <br />
            <div className="back">
                <p><span>Send your feedback:</span> moc.edargpu@tcatnac</p>
            </div>
            <br />

            <div className="policy">
                <p>Privacy Policy |</p>

                <p>Terms and Condition |</p>

                <p>Cookie Notice |</p>

                <p>Copyright Policy |</p>

                <p>Data Policy </p>

            </div>
            <br />
            <br />

            <div className="monks">
                <p>@ 2024 Design Momks. All rights reserved.</p>
            </div>

         

        </div>
    )
}
export default Footer


