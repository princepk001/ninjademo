import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import CardsSection from "./Components/CardsSection";
import CTA from "./Components/CTA";
import Footer from "./Components/Footer";
import Trusted from "./Components/Trusted";
import DigitalAppSection from "./Components/DigitalAppSection";
import ThreeColumnSection from "./Components/ThreeColumnSection";
import SpecialOffer from "./Components/SpecialOffer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Trusted/>
      <CardsSection />
      <SpecialOffer/>
      <ThreeColumnSection/>
      <DigitalAppSection/>
      <CTA />
      {/* <Footer /> */}
    </>
  );
}

export default App;