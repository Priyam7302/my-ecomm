import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './Home.css';
// import './ProductCard.css';

const Home = () => {

    let [products, setProducts] = useState([]);
    let [loading, setLoading] = useState(true);

    async function fetchData() {
        try {
            let response = await axios.get("https://fakestoreapi.com/products");
            console.log(response.data);
            setProducts(response.data)
        }
        catch {
            console.log(Error);
        }
        finally {
            setLoading(false);
        }
        
    }
    useEffect(() => {
        fetchData();
    },[])
    return (
        <div className='home'>
            {loading && <p>Loading....</p>}
            {!loading && (
                <div className='product-grid'>
                    {products.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            )}
        </div>


    );
}

export default Home;


// <div className='card'>
//     <img src={item.image} alt={item.title} />
//     <h3>{item.title}</h3>
//     <p>${item.price}</p>
//     <button>Add To Cart</button>
// </div>