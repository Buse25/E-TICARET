import React, { useState } from 'react'
import '../css/Header.css';
import logo from "../images/logo.png";
import { FaShoppingBasket } from "react-icons/fa";
import { CiLight } from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import '../App.css'
import Badge from '@mui/material/Badge'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCartCount } from '../redux/counterSlice';



// import { useSelector } from 'react-redux';        // <-- EKLE
// import { useNavigate } from 'react-router-dom';   // <-- EKLE
// diğer importların kalsın...


function Header() {
  const [theme, setTheme] =useState(false);
  const cartCount=useSelector(selectCartCount);
  //  const navigate = useNavigate();
  // const cartCount = useSelector(selectCartCount);

const navigate =useNavigate();

  const changeTheme =()=>{
    const root=document.getElementById("root");
    setTheme(!theme);
    if(theme){
      root.style.backgroundColor="black";
      root.style.color="#fff";

    }else{
       root.style.backgroundColor="#fff";
      root.style.color="black";
    }

  }
  //  const goCart = () => navigate('/cart');

  // const Sepet=()=>{

  // }
  


  return (
    <div style={{display:'flex', flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
        <div className='flex-row'>
           <img className='logo' src={logo} alt="logo" />
            <p>HBY A.Ş </p>
        </div>
        <div className='flex-row'>
            <input className='search-input' type='text' placeholder='yaz' />
            <div >
                {theme ? <FaMoon className='icon'  onClick={changeTheme}/> :        
                         <CiLight className='icon' onClick={changeTheme}/>
                }
               
                    <Badge badgeContent={cartCount} color ="primary" onClick={() => navigate('/cart')} style={{cursor:'pointer'}}>
                      <FaShoppingBasket className='icon' >
                   
                </FaShoppingBasket>

                    </Badge>

                

            </div>
            

        </div>
        
    </div>
  )
}

export default Header