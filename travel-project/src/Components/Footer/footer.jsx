import React from 'react'
import './footer.css'
import img7 from '../../Assets/img7.jpeg';
import { FiSend } from "react-icons/fi";


const Footer = () => {
  return (
    <section className="footer">
      <div className="imgDiv">
      <img src={img7} alt="Description of the photo" />
      </div>

      <div className="secContent container">
        <div className="contactDiv flex">
          <div className="text">
            <h2>KEEP IN TOUCH</h2>
            
          </div>

          <div className="inputDiv flex">
            <input type="text" placeholder='Enter Email Adress'  />
            <button className="btn flex" type = "submit">
              Send <FiSend classname="icon" />
            </button>
          </div>
        </div>

        <div className="footerCard flex">
          <div className="footerIntro flex">
            <div className="logoDiv">
              <a class = "logo" href="">
                Travel with us
              </a>
            </div>

            <div className="footerParagraph">
            Get in touch with us today to start planning your next adventure in Georgia! We can't wait to greet you and introduce you to the breathtaking wonders of our country.
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Footer