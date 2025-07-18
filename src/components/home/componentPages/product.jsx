import { useState, useEffect } from 'react'
import Card from "./card";
import style from "../style/card.module.css"
import image1 from "../images/banner-2.jpg"
import image2 from "../images/banner-1.jpg"
import image3 from "../images/banner-3.jpg"
export default function Product() {
    let [products, setProducts] = useState([])
    
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data =>{ console.log(data)
                 setProducts(data);
            })
    }, []);

    return (
        <>
         <div className={style.productcard}>
                 {products.map((product) => (
                     <Card 
                         image={product.image}                   
                         id={product.id}
                         category={product.category}
                         price={product.price}
                         description={product.description}
                         rating={product.rating.rate}
                         count ={product.rating.count}
                     />             
                 ))}
                 </div>
        </>
    )
}
