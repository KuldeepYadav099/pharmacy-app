import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore our Menu</h1>
        <p className='explore-menu-text'>Skip the trip to the pharmacy and get your medications delivered straight to your doorstep. Simply upload your prescription, select your required medicines, and place your order online safely and securely. We handle the rest with fast, reliable, and contact-free home delivery so you never have to miss a dose</p>
        <div className="explore-menu-list">
            {menu_list.map((item,index)=>{
                return(
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
                        <img className={category===item.menu_name?"active":""} src={item.menu_image} alt={item.menu_name}/>
                        <p>{item.menu_name}</p>
                    </div>    
                )
            })}
        </div>
        <hr />
    </div>
  )
}

export default ExploreMenu
