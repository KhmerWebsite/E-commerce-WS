import React, { useState } from 'react';
import { AiFillEye ,AiFillHeart} from "react-icons/ai";
import Homeproduct from './home_product';


const Shop = ({ addToCart }) => {
  const [trendingProduct, setTrendingProduct] = useState(Homeproduct);

  const filtercate = (x) => {
    const filterproduct = Homeproduct.filter((curElm) => curElm.type === x);
    setTrendingProduct(filterproduct);
  };

  const allTrendingProduct = () => {
    setTrendingProduct(Homeproduct);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(" Add to cart success!");
  };

  return (
    <div className="home">
      <div className="trending">
        <div className="container">
          <div className="left_box">
            <div className="header">
              <div className="heading">
                <h2 onClick={allTrendingProduct}>Trending product</h2>
              </div>
              <div className="cate">
                <h3 onClick={() => filtercate('New')}>New</h3>
                <h3 onClick={() => filtercate('featured')}>Featured</h3>
                <h3 onClick={() => filtercate('top')}>Top selling</h3>
              </div>
            </div>
            <div className="product">
              <div className="container">
                {trendingProduct.map((curElm) => (
                  <div className="box" key={curElm.id}>
                    <div className="image_box">
                      <img src={curElm.image} alt="" />
                      <div className="icon">
                        <div className="icon_box"><AiFillEye /></div>
                        <div className="icon_box"><AiFillHeart /></div>
                      </div>
                    </div>
                    <div className="info">
                      <h3>{curElm.Name}</h3>
                      <p>${curElm.price}</p>
                      <button className="btn" onClick={() => handleAddToCart(curElm)}>Add to cart</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;



