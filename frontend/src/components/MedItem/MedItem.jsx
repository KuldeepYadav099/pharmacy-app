import React, { useContext} from 'react'
import './MedItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const MedItem = ({ id, name, price, description, image }) => {

    
    const {cartItems,addToCart,removeFromCart,url}=useContext(StoreContext);

  return (
    <div className='med-item'>
      <div className="med-item-image-container">
        <img className='med-item-image' src={url+"/images/"+image} alt="" />
        {!cartItems[id]
            ?(<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt="" />)
            :(<div className='med-item-counter'>
                <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="" />
                <p>{cartItems[id]}</p>
                <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
            </div>
        )}    
      </div>
      <div className="med-item-info">
        <div className="med-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating stars" />
        </div>
        <p className="med-item-desc">{description}</p>
        <p className="med-item-price">${price}</p>
      </div>
    </div>
  )
}

export default MedItem