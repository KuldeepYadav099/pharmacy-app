import React, { useContext } from 'react'
import './MedDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import MedItem from '../MedItem/MedItem'
const MedDisplay = ({category}) => {
    const {food_list}=useContext(StoreContext)

  return (
    <div className='med-display' id='med-display'>
      <h2>Top Medicine Near You</h2>
      <div className="med-display-list">
        {food_list.map((item,index)=>{
          {console.log(category,item.category);}
          if(category==="All" || category===item.category){
            return <MedItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}></MedItem>
          }
            
        })}
      </div>
    </div>
  )
}

export default MedDisplay
