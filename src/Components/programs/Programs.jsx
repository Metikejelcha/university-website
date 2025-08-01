import React from "react";
import "./programs.css";
import grad1 from "../../assets/grad11.jpg";
import grad2 from "../../assets/grad22.jpg";
import grad3 from "../../assets/grad33.jpg";

import icon2 from "../../assets/icons8-storytelling-100 (2).png";
import icon3 from "../../assets/icons8-graduation-scroll-100 (2).png";
const Programs = () => {
  return (
    <div className="programs">
      <div className="program">
        <img src={grad1} alt="" />
        <div className="caption">
          <img src={icon2} alt="" />
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className="program">
        <img src={grad3} alt="" />
        <div className="caption">
          <img src={icon3} alt="" />
          <p>Master Degree</p>
        </div>
      </div>
      <div className="program">
        <img src={grad2} alt="" />
        <div className="caption">
          <img src={icon2} alt="" />
          <p>Post Graduation</p>
        </div>
      </div>
    </div>
  );
};

export default Programs;
