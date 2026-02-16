import React, { useEffect } from "react";
import "./Home.css";
import uycha from "../assets/uycha.png";
import kk from "../assets/kk.png";
import aa from "../assets/aa.png";
import ss from "../assets/ss.png";
import dom from "../assets/dom.png";
import dd from "../assets/dddd.png";
import ee from "../assets/ee.png";
import ee1 from "../assets/aaao.png";
import dd2 from "../assets/dd2.png";
import oxiri from "../assets/oxiri.png";
import karka from "../assets/hhhhh.png";
import kata from "../assets/kata.png";
import tor from "../assets/tor.png";
import dop from "../assets/dop.png";
import dop1 from "../assets/dop1.png";
import yonm from "../assets/yonm.png";
import yonm1 from "../assets/yonm1.png";

import { useState } from "react";


const Home = () => {
  const [home, setHome] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://698c128c21a248a27360636a.mockapi.io/house")
      .then((res) => res.json())
      .then((data) => {
        setHome(data.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        setError("Something went wrong!");
        setLoading(false);
      });
  }, []);
  return (
    <div>
      <header>
        <div className="boxa">
          <h1 className="h1" style={{ color: "black" }}>
            Find Your <br /> Dream Home
          </h1>
          <p>
            Explore our curated selection of exquisite <br /> properties
            meticulously tailored to your <br /> unique dream home vision
          </p>
          <button>Sign up</button>
        </div>
        <img src={uycha} className="uy" />
      </header>
      <div className="lak">
        <div className="lakbox">
          <h4>Location</h4>
          <img src={kk} className="kk" />
        </div>

        <div className="lakbox">
          <h4>Type</h4>
          <img src={aa} className="kk" />
        </div>

        <div className="lakbox">
          <h4 className="sda">Price Range</h4>
          <img src={ss} className="kk" />
        </div>
        <div className="bv">Sign up</div>
      </div>
      <main>
        <div className="main11">
          <div className="main1">
            <img className="dom1" src={dom} alt="" />
          </div>

          <div className="main2">
            <h2>
              We Help You To Find <br /> Your Dream Home
            </h2>
            <p className="de">
              From cozy cottages to luxurious estates, our <br /> dedicated team
              guides you through every step of the <br /> journey, ensuring your
              dream home becomes a reality
            </p>
            <div className="main2-box">
              <h3>8K+</h3>
              <h3>6K+</h3>
              <h3>2K+</h3>
            </div>
            <div className="main2-box1111">
              <p className="bor">Houses Available</p>
              <p className="bor">Houses Sold</p>
              <p className="bor">Trusted Agents</p>
            </div>
          </div>
        </div>
        <center>
          <h2 className="sss">Why Choose Us</h2>
          <p className="ger">
            Elevating Your Home Buying Experience with Expertise, Integrity, and
            Unmatched Personalized Service
          </p>
        </center>
        <div className="yonmayon">
          <div className="yon">
            <div className="n">
              <img className="dd" src={dd} alt="" />
            </div>
            <h5>Expert Guidance</h5>
            <p className="jj">
              Benefit from our team's <br /> seasoned expertise for a <br />{" "}
              smooth buying experience
            </p>
          </div>
          <div className="yon">
            <div className="n">
              <img className="dd" src={ee} alt="" />
            </div>
            <h5>Personalized Service</h5>
            <p className="jj">
              Our services adapt to your <br /> unique needs, making your <br />{" "}
              journey stress-free
            </p>
          </div>
          <div className="yon">
            <div className="n">
              <img className="dd" src={ee1} alt="" />
            </div>
            <h5>Transparent Process</h5>
            <p className="jj">
              Stay informed with our <br /> clear and honest approach <br /> to
              buying your home
            </p>
          </div>
          <div className="yon">
            <div className="n">
              <img className="dd" src={dd2} alt="" />
            </div>
            <h5>Exceptional Support</h5>
            <p className="jj">
              Providing peace of mind <br /> with our responsive and <br />{" "}
              attentive customer service
            </p>
          </div>
        </div>

        <center>
          <h2 className="dsds">Our Popular Residences</h2>
        </center>
      </main>

      {loading && <h2 className="center">Loading...</h2>}
      {error && <h2 className="center">{error}</h2>}

      <div className="cards">
        {home.map((item) => (
          <div className="card" key={item.id}>
            <img src={dom} alt="" className="card-img" />

            <div className="card-body">
              <h4>{item.location}</h4>

              <div className="card-info">
                <span>{item.rooms} Rooms</span>
                <span>{item.size} sq ft</span>
              </div>

              <div className="card-footer">
                <button className="btn">Sign up</button>
                <h3 className="dsaasa">${item.price}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <main className="niasasasa">
        <h2 className="ssssd">
          What People Say <br /> About Dwello
        </h2>

        <div className="parents">
          <div className="pe">
            <img className="sadadadd" src={oxiri} alt="" />
            <img className="adadsd" src={karka} alt="" />
            <h2 className="sddsds">Sarah Nguyen</h2>
            <h2 className="dsdsada">San Francisco</h2>
            <p className="sdsddsd">
              Dwello truly cares about their clients. <br /> They listened to my
              needs and <br /> preferences and helped me find the <br /> perfect
              home in the Bay Area. Their <br /> professionalism and attention
              to detail <br /> are unmatched.
            </p>
          </div>
          <div className="pe">
            <img className="sadadadd" src={dop} alt="" />
            <img className="adadsd" src={kata} alt="" />
            <h2 className="sddsds">Michael Rodriguez</h2>
            <h2 className="dsdsada">San Diego</h2>
            <p className="sdsddsd">
              I had a fantastic experience working <br /> with Dwello. Their
              expertise and <br /> personalized service exceeded my <br />{" "}
              expectations. I found my dream home <br /> quickly and smoothly.
              Highly <br /> recommended!
            </p>
          </div>
          <div className="pe">
            <img className="sadadadd" src={dop1} alt="" />
            <img className="adadsd" src={tor} alt="" />
            <h2 className="sddsds">Emily Johnson</h2>
            <h2 className="dsdsada">Los Angeles</h2>
            <p className="sdsddsd">
              Dwello made my dream of owning a <br /> home a reality! Their team
              provided <br /> exceptional support and guided me <br /> through
              every step of the process. I <br /> couldn't be happier with my
              new home!
            </p>
          </div>
        </div>
        <div className="naan">
          <img className="adadsd" src={yonm} alt="" />
          <img className="adadsd" src={yonm1} alt="" />
        </div>
      </main>
    </div>
  );
};

export default Home;