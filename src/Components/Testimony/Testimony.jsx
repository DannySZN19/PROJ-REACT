
import './Testimony.css'
import Tst from '../../assets/Test.png'
import Tsec from '../../assets/test1.png'


const Testimony = () => {

    return (
        <div className='Testimony'>

            <div className="Test-cont">
                <img src={Tst} alt="" />
            </div>
            <br />

            <div className="text6">
                <h1>GET TO KNOW OUR CLIENTS.

                </h1>
            </div>

            <div className="Test-sec">
                <img src={Tsec} alt="" />
            </div>

        </div>

        

     
                
    )
}
export default Testimony