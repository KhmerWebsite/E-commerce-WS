import React from 'react';
import { Routes, Route } from 'react-router';
import Home from './home';
import Shop from './shop';
import About from './about';
import Contact from './contact';
import Card from './card';

const Rout = ({ addToCart, cartItems }) => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='shop' element={<Shop addToCart={addToCart} />} />
      <Route path='card' element={<Card cartItems={cartItems} />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
    </Routes>
  );
};

export default Rout;