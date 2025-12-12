import React, { useState } from 'react';
import Nav from './comp/nav';
import { BrowserRouter } from 'react-router-dom';
import LoginForm from './comp/Login';
import Rout from './comp/rout';
import Footer from './comp/footer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const isLogin = localStorage.getItem('USER');

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  if (isLogin) {
    return (
      <BrowserRouter>
        <Nav />
        <Rout addToCart={addToCart} cartItems={cartItems} />
        <Footer />
      </BrowserRouter>
    );
  } else {
    return (
      <BrowserRouter>
        <LoginForm />
      </BrowserRouter>
    );
  }
}

export default App;