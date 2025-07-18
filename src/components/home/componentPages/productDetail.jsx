import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import style from '../style/card.module.css';

function ProductDetails() {
    const { id } = useParams(); // بنجيب id من URL
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching product:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;
    if (!product) return <p style={{ textAlign: 'center' }}>Product not found.</p>;
    console.log(product)
    return (
        <div className={style.card} style={{ maxWidth: '600px', margin: '30px auto' ,height:"100vh" }}>
            <img className={style.card_img} src={product.image} alt={product.title} />
            <div className={style.card_body}>
                <p className={style.card_text}><strong>Category:</strong> {product.category}</p>
                <h2 className={style.card_text}>{product.title}</h2>
                {/* <p className={style.card_text}><strong>Description:</strong> {product.description}</p> */}
                <p className={style.card_text}><strong>Rating:</strong> {product.rating?.rate} ({product.rating?.count})</p>
                <p className={style.card_text}><strong>Price:</strong> ${product.price}</p>
            </div>
        </div>
    );
}

export default ProductDetails;
