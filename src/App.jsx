import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/navbar/Nav";
import Mainpage from "./components/Main-page/Mainpage";
import HowItswork from "./components/How-its-work/Howitswork";
import Feature from "./components/Features/Features";
import ExploreServices from "./components/ExploreServices/ExploreServices";
import About from "./components/About/About";
import FrequentlyAQ from "./components/FrequentlyAQ/FrequentlyAQ";
import Card from "./components/Card/Card";
import Findskill from "./components/Findskills/Findskill";
import Footer from "./components/Footer/Footer";
import Service from "./components/Fourpage/Service";
import FourpageAbout from "./components/Fourpage/AboutSection";
import Contactus from "./components/Fourpage/Contactus";
import PrivacyPolicy from "./components/Fourpage/PrivacyPolicy";
import Terms from "./components/Fourpage/Terms";
import ScrollToTop from "./components/ScrollToTop";
import Signup from "./components/Signup/Signup";
import './App.css';

const HomePage = () => (
  <>
    <Mainpage />
    <HowItswork />
    <Feature />
    <ExploreServices />
    <About />
    <FrequentlyAQ />
    <Card />
    <Findskill />
  </>
);

const App = () => {
  const location = useLocation();

  return (
    <>
      {location.pathname !== '/signup' && <Nav />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<FourpageAbout />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      {location.pathname !== '/signup' && <Footer />}
    </>
  );
};

export default App;