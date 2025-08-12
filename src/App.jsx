// import Footer from "./components/Footer";
// import Frist from "./components/Frist";
// import Navbar from "./components/Navbar";

import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import AboutUs from "./components/AboutUs";
// import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import '@fortawesome/fontawesome-free/css/all.min.css';
import ContactUs from "./components/ContactUs";
import FAQ from "./components/FAQ";


// import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';
// import bootstrapp from 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
   <>
    <Navbar />
    <Slider />
    <Products />
    <Testimonials />
    <AboutUs />
    <Newsletter/>
    <ContactUs />
    <FAQ />
    {/* <Footer /> */}
    
    
   </>
  )
}
export default App;