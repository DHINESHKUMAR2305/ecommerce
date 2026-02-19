import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import {Fragment, useEffect, useState} from 'react';

const Home = ()=>
{
    const [product,setProduct] = useState([])

    const [searchparams,setSearchparams] = useSearchParams();

    useEffect(()=>
    {
        fetch(process.env.REACT_APP_API_URL+"/products?"+searchparams).then((res)=>res.json()).then((res)=>setProduct(res['products']))
    },[searchparams])

    // console.log(process.env.REACT_APP_API_URL+"/products?"+searchparams)

    return(
        <Fragment>

            <h1 id="products_heading">Latest Products</h1>

            <section id="products" className="container mt-5">
            <div className="row">
                {product.map((productt)=>
                (
                    <ProductCard productt={productt} key={productt._id}/>
                ))}
            </div>
            </section>
        </Fragment>
    )
}

export default Home;
