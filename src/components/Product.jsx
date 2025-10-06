import React from 'react'
import '../App.css'
import { useState } from 'react';
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/counterSlice'; // yol sende farklıysa düzelt


import Sepette from './Sepette';

function Product ({product}) {

  const {id, price, image, title, description}= product;
    console.log({title})
    const dispatch=useDispatch();
    
     const [showDetail, setShowDetail] = useState(false) 
    const detail = () => { 
      setShowDetail(!showDetail)
  }
  const [count , setCount]=useState(0);
  const artı=()=>{
    setCount(count +  1)
  }
  const eksi=()=>{
    setCount(count-1)
  }
 const handleAdd=()=>{
  const qty =typeof count==='number' && count > 0 ? count : 1;
  dispatch(addToCart({product, qty}));
 };

  return (
    <div className='card'>
      
      <img  className='image' src={image} alt='' />
      <div>
          <p style={{height:'100px'}}>
            {title}
          </p>
          <h3 style={{height:'10px'}}>
            {price}TL
          </h3>
      </div>
      <div className='flex-row'>
          <button className='detail' onClick={detail}>
            {showDetail ? 'Kapat' : 'Detay Gör'}
            </button>
      </div>
       <div className='flex-row'>
              <CiCircleMinus className='view' onClick={eksi}/>
              {count}
              <CiCirclePlus className='view' onClick={artı}/>
       </div>

       <div className='sepet' style={{justifyContent: 'center',alignItems:'center',height:'100%'}}>
        <button onClick={handleAdd}>Sepete Ekle </button>
       </div>


      {/* showDetail true olduğunda detay kutusu görünür */}
      {showDetail && (
        <div className="detail-card">
          <p style={{ marginTop: '10px' }}>{description}</p>
        </div>
      )}

    </div>
  )
}

export default Product