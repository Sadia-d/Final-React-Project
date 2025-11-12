import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";



const Home = () => {

    const [products,setProducts] = useState([])
    const data = useLoaderData();

    useEffect(() =>{
        const isPopular= data.filter(product => product.isPopular )
        setProducts(isPopular)
    },[])


    return (
        <div>
                <div>
                    <h1>Our Popular Products</h1>
                    <div>
                
                        
                    </div>
                </div>
        </div>
    );
};

export default Home;