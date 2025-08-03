import "./App.css"
import AboutPage from "./Pages/AboutPage";
import FeaturedPage from "./Pages/FeaturedPage";
import FooterPage from "./Pages/FooterPage";
import HomePage from "./Pages/HomePage";
import ReadyPage from "./Pages/ReadyPage";
import ServicePage from "./Pages/ServicesPage";
import TeamPage from "./Pages/TeamPage";
import TestimonyPage from "./Pages/TestimonyPage";
import TrustPage from "./Pages/TrustPage";
// import NavPage from "./Pages/NavPage";


const App =()=>{
  
    return(
        <div>
        <HomePage />
        {/* <NavPage /> */}
        <TeamPage />
        <AboutPage />
        <FeaturedPage />
        <TrustPage />
        <ServicePage />
        <TestimonyPage />
        <ReadyPage />
        <FooterPage />

    </div>

    )
};

export default App