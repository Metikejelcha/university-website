import React, { useRef } from "react";
import "./testimonials.css";
import campus1 from "../../assets/campus11.jpg";
import campus2 from "../../assets/campus2.jpg";
import campus3 from "../../assets/campus3.jpg";
import campus4 from "../../assets/campus4.jpg";
import next_icon from "../../assets/icons8-arrow-50.png";
import back_icon from "../../assets/icons8-arrow-50 (1).png";
const Testimonials = () => {
  const slider = useRef();
  let tx = 0;
  const slideForward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };
  return (
    <div className="testimonials">
      <img
        src={next_icon}
        alt=""
        className="next_icon"
        onClick={slideForward}
      />
      <img
        src={back_icon}
        alt=""
        className="back_icon"
        onClick={slideBackward}
      />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={campus1} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edustry, USA</span>
                </div>
              </div>
              <p>
                choose t purse my degree at Edustry was one of the best
                decisions I've ever made.The supportive community,
                state-of-the-art facilities,and commitement to academic
                excellence have trully exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={campus4} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edustry, USA</span>
                </div>
              </div>
              <p>
                choose t purse my degree at Edustry was one of the best
                decisions I've ever made.The supportive community,
                state-of-the-art facilities,and commitement to academic
                excellence have trully exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={campus2} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edustry, USA</span>
                </div>
              </div>
              <p>
                choose t purse my degree at Edustry was one of the best
                decisions I've ever made.The supportive community,
                state-of-the-art facilities,and commitement to academic
                excellence have trully exceeded my expectations
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={campus3} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edustry, USA</span>
                </div>
              </div>
              <p>
                choose t purse my degree at Edustry was one of the best
                decisions I've ever made.The supportive community,
                state-of-the-art facilities,and commitement to academic
                excellence have trully exceeded my expectations
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
