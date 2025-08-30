import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Home/LandingPage";
import AboutUs from "./About/AboutUs";
import Services from "./Services/Services";
import Gallery from "./Gallery/Gallery";
import Contact from "./Contact/Contact";
import SubServices from "./Services/SubServices";
const MainRoutes=()=>{
    return(
     <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/subservice" element={<SubServices />} />
     
     </Routes>
    )
}
export default MainRoutes;