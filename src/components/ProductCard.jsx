import './ProductCard.css';
// import { useCart } from "../Contexts/CartProvider";
//
import  { useContext } from "react";
import {cartContext} from "../Contexts/CartProvider";

function ProductCard({ product }) { 
    // const { cart, setCart } = useCart();
    const { cart, setCart } = useContext(cartContext);


    function handleAddToCart(productId) {
        if (cart.includes(productId)) {
            alert("Product Already in Cart");
        } else {
            const newCart = [...cart, productId];
            setCart(newCart);
            console.log("Cart:", newCart);    
        }
        
    }

    return (
        <div className="product-card">
            <img src={product.image} alt={product.title} className="product-image" />
            <h3 className="product-title">{product.title}</h3>

            <div className="card-bottom">
                <p className="product-price">${product.price}</p>
                <button onClick={()=>handleAddToCart(product.id)} className="add-to-cart">Add to Cart</button>
            </div>
        </div>
    );
}

export default ProductCard;

