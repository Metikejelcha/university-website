import { useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/hero/hero";
import Programs from "./Components/programs/Programs";
import Title from "./Components/title/Title";
import About from "./Components/about/About";
import Campus from "./Components/campus/Campus";
import Testimonials from "./Components/testimonials/Testimonials";
import Contact from "./Components/contact/Contact";
import Footer from "./Components/footer/Footer";

const App = () => {
  useEffect(() => {
    const handleResize = () => {
      window.location.reload(); // reloads the entire app
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle="Our PROGRAM" title="what we offer" />
        <Programs />
        <About />
        <Title subTitle="Gallery" title="Campus photos" />
        <Campus />
        <Title subTitle="TESTIMONIALS" title="What Student Says" />
        <Testimonials />
        <Title subTitle="Contact Us" title="Get in touch" />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
