import NavPage from '../../Pages/NavPage'
import './Home.css'
import Plat from '../../assets/platform.png'
import Open from '../../assets/open.png'
import Phone from '../../assets/home-img.png'


const Home = () => {

  return (
    <div className='Home-Cont'>
      <NavPage />

      <div className="Home-Sec">

        <div className='text-container'>
          <div className='plat'>
            <img src={Plat} alt="" />
          </div>

          <h1>FINANCE WITH <br />
            SECURITY AND <br />
            <span>FLEXIBILITY</span>
          </h1>
          <br />

          <p>No-Fee Checking Account With Cash Back Rewards. <br />
            Enjoy Fee-Free Banking And Earn Cash Back On Your <br />
            Everyday Purchases. </p>

          <div className='Open'>
            <img src={Open} alt="" />
          </div>
        </div>

        <div className="phone">
          <img src={Phone} alt="" />
        </div>
      </div>

      






    </div>

  )

}
export default Home