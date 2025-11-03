import React from "react";
import "../App.css";
// import img from "../components/images/img.jpeg";

export default function Section2() {
  return (
    <>
      <div className="main">
        <div className="image">
           <div className="container1">
            <img
              id="img"
              // src={require("../components/images/img3.jpeg")}
              alt="Description"
            />
          </div>
         
        </div>
        <div className="text">
           <p>
            Babar Azam is a prominent Pakistani cricketer widely regarded as one
            of the finest contemporary batsmen in world cricket. Known for his
            elegant batting style and technical proficiency, he has consistently
            delivered outstanding performances across all formats of the game.
            Babar has captained the Pakistan national team in multiple formats,
            leading with distinction and earning respect for his strategic
            acumen and calm demeanor. With numerous records and accolades to his
            name, including being ranked among the top batters in ICC rankings,
            he has become a cornerstone of Pakistani cricket and an inspiration
            to aspiring cricketers worldwide.
          </p>
         
        </div>
      </div>
    </>
  );
}
