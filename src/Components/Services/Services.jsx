import Icon from '../../assets/serve.png'
import './Services.css'
import A from '../../assets/Service.png'
import B from '../../assets/serve1.png'
import C from '../../assets/serve2.png'
import D from '../../assets/view.png'

const Services = () => {

    return (
        <div className='Services'>

            <div className="icon">
                <img src={Icon} alt="" />
            </div>
            <br />

            <div className="text5">
                <h1>CAN HELP YOU ACHIEVE <br />
                    FINANCIAL SUCCESS
                </h1>
            </div>

            <div className="vices">
                <img src={A} alt="" />
            </div>

            <div className="vices-cont">
                <img src={B} alt="" />
            </div>

            <div className="vices-in">
                <img src={C} alt="" />
            </div>

            <div className="more">
                <img src={D} alt="" />
            </div>


        </div>
    )
}
export default Services