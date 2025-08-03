import Abt from '../../assets/chartino.png'
import Bts from '../../assets/Abts.png'
import './About.css'
import Table from '../../assets/About-img.png'

const About = () => {

    return (
        <div className='scoop'>

            <div className="abt-img">
                <img src={Abt} alt="" />

            </div>

            <div className="About Us">
                <img src={Bts} alt="" />

                <div className="text2">
                    <h1>ALL YOUR MONEY <br />
                        NEEDS IN ONE APP <br />
                    </h1>
                </div>
                <div className="table">
                    <img src={Table} alt="" />
                </div>
            </div>





        </div>

    )
}
export default About