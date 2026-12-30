import React, { useState, useEffect } from 'react';
import './main.css';
import CountdownTimer from './CountdownTimer';
import Modal from '../Modal/Modal';
import img1 from '../../Assets/img1.jpeg';
import img2 from '../../Assets/img2.jpeg';
import img3 from '../../Assets/img3.jpeg';
import img4 from '../../Assets/img4.jpeg';
import img5 from '../../Assets/img5.jpeg';

const Data = [
  {
    id: 1,
    imgSrc: img1,
    leaveHour: 0,
    leaveMinute: 30,
    destTitle: 'Georgia',
    location: 'Country',
    fees: '$1250',
    description: "A country of ancient culture, where the breathtaking beauty of nature provides the perfect backdrop for infinite adventures and memorable experiences that will stay with you forever."
  },
  {
    id: 2,
    imgSrc: img2,
    leaveHour: 22,
    leaveMinute: 0,
    destTitle: 'Germany',
    location: 'Country',
    fees: '$2000',
    description: "Why is Germany famous for tourism? It has extremely favorable vacation conditions, such as magnificent mountain ranges, lake and river sceneries, the coasts and islands of the North Sea and the East Sea, numerous cultural monuments and a large number of towns full of tradition, as well as well-developed infrastructure."
  },
  {
    id: 3,
    imgSrc: img3,
    leaveHour: 23,
    leaveMinute: 0,
    destTitle: 'Italy',
    location: 'Country',
    fees: '$2500',
    description: "Italy is an iconic and highly sought-after vacation destination. It initially draws visitors in with its promise of a rich cultural heritage, a decadent and flavorful cuisine, outstanding landscape views, and countless awe-inspiring monuments and museums."
  },
  {
    id: 4,
    imgSrc: img4,
    leaveHour: 17,
    leaveMinute: 30,
    destTitle: 'Spain',
    location: 'Country',
    fees: '$3500',
    description: "Spain is a storied country of stone castles, snowcapped mountains, vast monuments, and sophisticated cities, all of which have made it a favoured travel destination. The country is geographically and culturally diverse. Its heartland is the Meseta, a broad central plateau half a mile above sea level."
  },
  {
    id: 5,
    imgSrc: img5,
    leaveHour: 15,
    leaveMinute: 45,
    destTitle: 'Kutaisi',
    location: 'City',
    fees: '$5000',
    description: "Kutaisi siyvarulis qalaqia."
  }
];

const Main = ({ destinationFilter, dateFilter, priceFilter }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [filteredData, setFilteredData] = useState(Data);

  useEffect(() => {
    let filtered = Data;

    if (destinationFilter) {
      filtered = filtered.filter(destination =>
        destination.destTitle.toLowerCase().includes(destinationFilter.toLowerCase())
      );
    }

    if (priceFilter) {
      filtered = filtered.filter(destination =>
        parseInt(destination.fees.replace('$', '')) <= priceFilter
      );
    }

    setFilteredData(filtered);
  }, [destinationFilter, dateFilter, priceFilter]);

  const handleDetailsClick = (destination) => {
    setSelectedDestination(destination);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDestination(null);
  };

  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 className="title">
          Our current destinations
        </h3>
      </div>

      <div className="seeContent grid">
        {
          filteredData.map((destination) => {
            const { id, imgSrc, leaveHour, leaveMinute, destTitle, location, fees, description } = destination;
            return (
              <div data-aos="fade-up" key={id} className="singleDestination">
                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">
                  <h4 className="destTitle">{destTitle}</h4>
                  <span className="continent flex">
                    <span className="name">{location}</span>
                  </span>

                  <div className="fees flex">
                    <div className="grade">
                      <CountdownTimer hour={leaveHour} minute={leaveMinute} />
                    </div>

                    <div className="price">
                      <h5>{fees}</h5>
                    </div>
                  </div>

                  <div className="desc">
                    <p>{description}</p>
                  </div>

                  <button className="btn flex" onClick={() => handleDetailsClick(destination)}>DETAILS</button>
                </div>
              </div>
            );
          })
        }
      </div>

      <Modal show={showModal} onClose={handleCloseModal} destination={selectedDestination} />
    </section>
  );
};

export default Main;