// CartItem.jsx - Individual Item Row
import React, { useState, useEffect } from 'react';

import { useDispatch } from 'react-redux';
import { addItem, removeItem, } from '../redux/slices/cartSlice'

const CartItem = ({ item }) => {
    const [products, setProducts] = useState([]);
     useEffect(()=>{
    getproductdetails();
      },[])
    const getproductdetails=async()=>{
    try{
      const token=localStorage.getItem("token");
      console.log(token);
      
      const res=await axios.get("https://module-5-backend-deploment-1.onrender.com/products/getproduct",{
        headers:{Authorization:`Bearer ${token}` }
      })
      console.log(res.data.result);
      
      setProducts(res.data.result)
      
            setLoading(false);
    }
    catch(err)
    {
      console.log("Error in data",err);
      
    }}

//   const products  = item;
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={products.imageUrl} alt={products.productName} style={{ width: '50px' }} />
      <div className="details">
        <h3>{products.productName}</h3>
        <p>${products.price} x {quantity}</p>
      </div>
      <div className="actions">
        <button onClick={() => dispatch(removeItem(_id))}>-</button>
        <span>{quantity}</span>
        <button onClick={() => dispatch(addItem(item))}>+</button>
      </div>
    </div>
  );
};

export default CartItem;
