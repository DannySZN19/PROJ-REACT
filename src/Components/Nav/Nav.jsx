import './Nav.css'
import Logo from '../../assets/logo.png'




const Nav = () => {

    return (
        //    NAVIGATION 

    <nav>
        <div class="logo">
            <img src={Logo} alt="" />

        </div>
        <ul>
            <li>Personal Loan</li>

            <li>One Card</li>

            <li>Savings</li>

            <li>Checking</li>

            <li>Help</li>
        </ul>

        <button class="CU">
            Sign in
        </button>
    </nav>
        



        

    )

}
export default Nav

