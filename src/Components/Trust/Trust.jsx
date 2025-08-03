import Iphone from '../../assets/phone-card.png'
import './Trust.css'
import With from '../../assets/with-img.png'
import Start from '../../assets/started.png'


const Trust = () => {

    return (

        <div className="Trust">

            <div className='Trust-Cont'>

                <div className="Trust-Sec">

                    <div className="img">
                        <img src={Iphone} alt="" />
                    </div>

                    <div className="Ness">
                        <img src={With} alt="" />
                        <br />
                        <br />
                        <div className="text4">
                            <h1>WE VALUE YOUR TRUST <br />
                                AND SECURITY. <br />
                            </h1>
                            <br />

                            <p>Our Mission is To Make Finance More Accesible, Transparent, And Secure<br />
                                For Everyone. With Cutting.
                            </p>

                        </div>
                        <br />

                        <div className="Gets">
                            <img src={Start} alt="" />
                        </div>

                    </div>


                </div>

            </div>

        </div>





    )
}
export default Trust