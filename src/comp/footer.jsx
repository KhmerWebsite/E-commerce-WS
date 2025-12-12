import React from 'react';
import './footer.css'
import { FaPiggyBank } from "react-icons/fa6";
import { FaShippingFast } from "react-icons/fa";
import { FaHeadphonesSimple } from "react-icons/fa6";
import { FaWallet } from "react-icons/fa6";
const Footer = () => {
    return (
        <>
        <div className="footer">
            <div className="contianer">
                <div className="left_box">
                    <div className="box">
                        <div className="icon">
                            <FaPiggyBank />
                        </div>
                        <div className="detail">
                            <h3>Great Saving</h3>
                            <p>Lorem, ipsum dolor sit amet</p>
                        </div>
                    </div>
                        <div className="box">
                        <div className="icon">
                            <FaShippingFast />
                        </div>
                        <div className="detail">
                            <h3>Free delivery</h3>
                            <p>Lorem, ipsum dolor sit amet</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon">
                            <FaHeadphonesSimple />
                        </div>
                        <div className="detail">
                            <h3>24x7 support</h3>
                            <p>Lorem, ipsum dolor sit amet</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon">
                            <FaWallet />
                        </div>
                        <div className="detail">
                            <h3>Money back</h3>
                            <p>Lorem, ipsum dolor sit amet</p>
                        </div>
                    </div>
                    </div>
                    <div className="right_box">
                        <div className="header">
                            <img src="image/logo2.svg" alt="logo" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Totam id veritatis aliquam fugiat quibusdam illo tenetur dolor minus iure sapiente ipsum sunt, ad cupiditate quia iusto vitae autem a praesentium.</p>
                        </div>
                        <div className="bottom">
                            <div className="box">
                                <h3>Your Account</h3>
                                <ul>
                                    <li>About us</li>
                                    <li>Account</li>
                                    <li>Payment</li>
                                    <li>sales</li>
                                </ul>
                            </div>
                            <div className="box">
                                <h3>Products</h3>
                                <ul>
                                    <li>Delivery</li>
                                    <li>Track Oder</li>
                                    <li>New Product</li>
                                    <li>Old Product</li>
                                </ul>
                            </div>
                            <div className="box">
                                <h3>Contact Us</h3>
                                <ul>
                                    <li>Angtean Toul Kork , Cambodia </li>
                                    <li>(+855)123456789</li>
                                    <li>Long143@gmail.com</li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;