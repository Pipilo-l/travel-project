import React, { useState } from 'react';
import './navbar.css';
import { AiFillCloseCircle } from "react-icons/ai";
import { TbGridDots } from "react-icons/tb";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { RiTranslate2 } from "react-icons/ri";

const Navbar = () => {
  const [state, setState] = useState("navBar");
  const [formState, setFormState] = useState(false);
  const [contactFormState, setContactFormState] = useState(false);
  const [languageMenuState, setLanguageMenuState] = useState(false);

  const showNav = () => {
    setState('navBar activeNavbar');
  };

  const removeNav = () => {
    setState('navBar');
  };

  const alterForm = () => {
    setFormState(!formState);
  };

  const toggleContactForm = () => {
    setContactFormState(!contactFormState);
  };

  const toggleLanguageMenu = () => {
    setLanguageMenuState(!languageMenuState);
  };

  return (
    <section className='navBarSection'>
      <header className='header flex'>
        <div className='logoDiv'>
          <a href="#" className="logo flex">
            <h1>Travel_Company.</h1>
          </a>
        </div>
        
       
        <div className={state}>
          <ul className="navLists flex">
            <li className="navItem">
              <a href="#" className="navLink">Home</a>
            </li>
           
            <li className="navItem">
              <a href="#" className="navLink">Tours</a>
            </li>
            <li className="navItem">
              <a href="#" className="navLink">About</a>
            </li>
            <li className="navItem">
              <a href="#" className="navLink">Pages</a>
            </li>
            <li className="navItem">
              <a href="#" onClick={toggleContactForm} className="navLink contactLink">
                <span>Contact Us</span>
              </a>
            </li>
            <li className="navItem languageLink">
              <a href="#" className="navLink" onClick={toggleLanguageMenu}>
                <RiTranslate2 className="icon" />
                <span>Language</span>
              </a>
              {languageMenuState && (
                <ul className="languageMenu">
                  <li><a href="#">Georgian</a></li>
                  <li><a href="#">English</a></li>
                  <li><a href="#">Spanish</a></li>
                </ul>
              )}
            </li>
            <button onClick={alterForm} className='btn'>
              <a href="#">Login</a>
            </button>
          </ul>
          <div onClick={removeNav} className="closeNavbar">
            <AiFillCloseCircle className="icon" />
          </div>
        </div>
        <div onClick={showNav} className="toggleNavbar">
          <TbGridDots className="icon" />
        </div>
      </header>

      
      <div className="login-page">
        <div className={formState ? "form activeForm" : "form"}>
          <form className="login-form">
            <button action="" className="login-action btn"><FaGoogle />Login with Google</button>
            <button action="" className="login-action btn"><FaFacebookF />Login with Facebook</button>
          
            <input type="text" placeholder="username" />
            <input type="password" placeholder="password" />
            <button className="btn">Login</button>
            <p className="message">Not registered? <a href="#">Create an account</a></p>
          </form>
        </div>
      </div>

    
      {contactFormState && (
        <div className="contact-page">
          <div className="form">
            <form className="contact-form">
              <input type="text" placeholder="Name" required />
              <input type="email" placeholder="Email" required />
              <textarea placeholder="Message" required></textarea>
              <button className="btn">Send</button>
            </form>
          </div>
          <button className="closeFormBtn" onClick={toggleContactForm}>✖</button>
        </div>
      )}
    </section>
  );
};

export default Navbar;
