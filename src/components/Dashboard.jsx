import { useEffect, useState } from 'react';
import './Dashboard.css'
import axios from 'axios';

function Dashboard() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        const data = axios.get('https://fakestoreapi.com/products')
            .then((res) => {
                console.log("data", res.data);
                setProducts(res.data);
            })
            .catch((err) => {
                console.log("error", err);
            })

    }, []);


    return (
        <>
            <div className="dashboard-container">
                <div className='search-item'>
                    <input className="search-input" placeholder='🔍search...' />
                    <button className='btn'>Search</button>
                </div>
                <div className="dashboard-main">
                    {products.map((productItem) => (
                        <div className="card" key={productItem.id}>
                            <p>{productItem.title}</p>
                            <p>{productItem.id}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Dashboard;