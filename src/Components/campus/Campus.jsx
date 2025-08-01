import React from "react";
import "./campus.css";
import campus1 from "../../assets/campus11.jpg";
import campus2 from "../../assets/campus2.jpg";
import campus3 from "../../assets/campus3.jpg";
import campus4 from "../../assets/campus4.jpg";
import arrow from "../../assets/icons8-arrow-24.png";
const Campus = () => {
  return (
    <div className="campus">
      <div className="gallery">
        <img src={campus1} alt="" />
        <img src={campus2} alt="" />
        <img src={campus3} alt="" />
        <img src={campus4} alt="" />
      </div>
      <button className="btn dark-btn">
        see more here
        <img src={arrow} alt="" />
      </button>
    </div>
  );
};

export default Campus;
