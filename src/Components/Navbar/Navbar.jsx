import React, { useEffect, useState } from "react";
import "./navbar.css";
import logo from "../../assets/graduation-hat.png";
import { Link } from "react-scroll";
import menu from "../../assets/menu.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 150 ? setSticky(true) : setSticky(false);
    });
  }, []);
  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  };
  return (
    <>
      <nav className={`container ${sticky ? "dark-nav" : " "}`}>
        <img src={logo} alt="" className="logo" />
        <ul className={mobileMenu ? "" : "hide-mobile-menu"}>
          <li>
            <Link to="hero" smooth={true} offset={0} duration={500}>
              Home
            </Link>
          </li>
          <li>
            <Link to="program" smooth={true} offset={-230} duration={500}>
              Program
            </Link>{" "}
          </li>
          <li>
            <Link to="about" smooth={true} offset={-50} duration={500}>
              About us
            </Link>{" "}
          </li>
          <li>
            <Link to="campus" smooth={true} offset={-180} duration={500}>
              Campus
            </Link>
          </li>
          <li>
            <Link to="testimonials" smooth={true} offset={-230} duration={500}>
              Testimonial
            </Link>
          </li>
          <li>
            <Link
              to="contact"
              smooth={true}
              offset={-230}
              duration={500}
              className="btn"
            >
              Contact us
            </Link>
          </li>
        </ul>
        <img src={menu} alt="" className="menu" onClick={toggleMenu} />
      </nav>
    </>
  );
};

export default Navbar;
