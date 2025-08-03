import './Featured.css'
import FTN from '../../assets/ftn.png'
import Start from '../../assets/started.png'
import Feat from '../../assets/Featured-img.png'

const Featured = () => {

    return (
        <div className='New'>
            <div className="ftn-icon">
                <img src={FTN} alt="" />
                <br />
                <br />
                <div className="text3">
                    <h1>ALL THE FEATURES <br />
                        IN ONE APP <br />
                    </h1>
                    <br />
                    <ul>
                        <li>Get 3% Cashback on everyday Purchases 2% on <br />
                            Everything Else4.
                        </li>
                        <br />
                        <li>Extra Spending Power When you have rewards checking <br />
                            Through Upgrade 6.
                        </li>
                    </ul>
                </div>
                <br />
                <br />
                <div className="started">
                    <img src={Start} alt="" />
                </div>

            </div>

            <div className="feat-img">
                <img src={Feat} alt="" />
            </div>


        </div>
    )
}
export default Featured