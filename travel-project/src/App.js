import React, { useState } from 'react';
import './app.css';
import Navbar from './Components/Navbar/navbar';
import Home from './Components/Home/home';
import Main from './Components/Main/main';
import Footer from './Components/Footer/footer';

const App = () => {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [maxPrice, setMaxPrice] = useState(5000);

  return (
    <>
      <Navbar />
      <Home 
        setDestination={setDestination} 
        setDate={setDate} 
        setMaxPrice={setMaxPrice} 
        destination={destination} 
        date={date} 
        maxPrice={maxPrice} 
      />
      <Main 
        destinationFilter={destination} 
        dateFilter={date} 
        priceFilter={maxPrice} 
      />
      <Footer />
    </>
  );
}

export default App;