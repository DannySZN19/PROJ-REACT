
import './Ready.css'
import F from '../../assets/scan-group.png'
import G from '../../assets/started.png'

const Ready = () => {

    return (
        <div className='Ready'>
            <div className="Ready-cont">
                <div className="Ready-sec">

                    <div className="text7">
                        <h1>ARE YOU READY <br />
                            TO START?
                        </h1>
                        <br />
                        <p>Personalize your settings, follow your progress, archive your<br />
                            highlights and notes automatically.
                        </p>
                        <br />
                        <br />
                        <div className="Sets">
                            <img src={G} alt="" />
                        </div>
                    </div>

                    <div className="scan">
                        <img src={F} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Ready