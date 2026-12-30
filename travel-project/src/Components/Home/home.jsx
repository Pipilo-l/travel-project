import React, { useEffect } from 'react';
import './home.css';
import img6 from '../../Assets/img6.jpeg';
import { GrLocation } from "react-icons/gr";

import Aos from 'aos';
import 'aos/dist/aos.css';

const Home = ({ destination,maxPrice, setDestination,setMaxPrice }) => {
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return (
    <section className="home">
      <div className="overlay"></div>
      <img src={img6} alt="Description of the photo" />
      <div className="homeContent container">
        <div className="textDiv">
          <span data-aos="fade-up" className="smallText">
            Travel_company
          </span>
          <h1 data-aos="fade-up" className="homeTitle">
            Plan Your Journey
          </h1>
        </div>
        <div className="cardDiv grid">
          <div className="destinationInput">
            <label htmlFor="destination">Search your destination</label>
            <div className="input flex">
              <input
                type="text"
                placeholder="Enter name here...."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
              <GrLocation className="icon" />
            </div>
          </div>
           <div className="priceInput">
            <div className="label_total flex">
              <label htmlFor="price">Max price:</label>
              <h3 className="total">${maxPrice}</h3>
            </div>
            <div className="input flex">
              <input
                type="range"
                max="5000"
                min="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="searchOptions vertical">
        </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
