import React, { useState } from 'react';
// import { Link } from "react-router-dom";
// import { useCart } from "../Contexts/CartProvider";
//
import  { useContext } from "react";
import { cartContext } from "../Contexts/CartProvider";

import './Header.css';



const Header = () => {
    // const { cart } = useCart();
    const { cart } = useContext(cartContext);
    return (
        <div className='header'> 
            <h1>My Ecommerce </h1>
            <ul>
                <li>
                    <a href='/'>Home</a>
                </li>
                <li>
                    <a href='/about'>About</a>
                    </li>
                <li><a href='/cart'></a>Cart
                    {cart.length > 0 && <span>{cart.length}</span>}</li>
                <li><a href='/login'></a>Login</li>
            </ul>
        </div>
    );
}

export default Header;
