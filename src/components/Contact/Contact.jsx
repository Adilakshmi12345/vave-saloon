import { Button } from "../About/AboutUs";
import HeroSection from "../About/HeroSection";
import ContactForm from "./ContactForm";
import OurBranches from "./OurBrances";
import { useEffect } from "react";
const Contact=()=>{
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
   return(
    <>
        <HeroSection
              title="Contact Us"
              description="Have a question, need help, or ready to book? We’re here for you."
              bgImage="images/contact-bg-img.png"
            />
            <ContactForm/>
            <OurBranches/>
            <Button/>
    </>
   );
}
export default Contact;