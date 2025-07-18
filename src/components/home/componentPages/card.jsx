import React, { Component } from 'react'
import style from "../style/card.module.css"
import { Link } from 'react-router-dom';
import ProductDetails from './productDetail';

export default class Card extends Component {
  handleClick = () => {
    console.log("Product ID:", this.props.id);
  }
  render() {
    let { id, title, price, description, image, rating, count, category } = this.props
    
    return (
     
        <div className={style.card}>
          <img className={style.card_img} src={image} alt="Card image" />

          <div className={style.card_body}>
          <Link to={`/ProductDetails/${id}`}>
            <button>product details</button>

          </Link>
          <p className={style.card_text}>{category}</p>
          <p className={style.card_text}>{price}</p>
        
          
          </div>
        </div>
      
    )
  }
}
