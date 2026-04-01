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
            <div className="dashboard-main">
                <div className='search-item'>
                    <span className="icon">🔍</span>
                    <input placeholder='search...'/>
                </div>
                {products.map((productItem) => (
                        <div className="card" key={productItem.id}>
                            <p>{productItem.title}</p>
                            <p>{productItem.id}</p>
                        </div>       
                ))}
            </div>
        </>
    )
}

export default Dashboard;