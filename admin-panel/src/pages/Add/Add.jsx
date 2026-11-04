import React, { useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from "axios"
import { toast } from 'react-toastify'
import { useAdmin } from '../../context/AdminContext'

const Add = ({url}) => {

    const [image,setImage] = useState(false);
    const { token } = useAdmin();
    const [data,setData] = useState({
      name:"",
      description:"",
      price:"",
      category:"Tablets"
    })

    const onChangeHandler = (event) => {
      const name = event.target.name;
      const value = event.target.value;
      setData(data=>({...data,[name]:value}))
    }

const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
        if (!image) {
            toast.error("Please select an image");
            return;
        }

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        formData.append("image", image);

        const response = await axios.post(
            `${url}/api/med/add`,
            formData,
            { headers: { token } }
        )

        if (response.data.success) {
            toast.success(response.data.message || "Medicine added successfully");

            setData({
                name: "",
                description: "",
                price: "",
                category: "Tablets"
            })

            setImage(false);
        } else {
            toast.error(response.data.message || "Medicine not added");
        }

    } catch (error) {
        console.error("Add medicine error:", error);

        toast.error(
            error.response?.data?.message ||
            error.message ||
            "Something went wrong while adding medicine"
        )
    }
}

  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
          </label>
          <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required />
        </div>
        <div className="add-product-name flex-col">
          <p>Product name</p>
          <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type here' />
        </div>
        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Write content here' required></textarea>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product category</p>
            <select onChange={onChangeHandler} name="category">
              <option value="Tablets">Tablets</option>
              <option value="Syrups">Syrups</option>
              <option value="Capsules">Capsules</option>
              <option value="Injections">Injections</option>
              <option value="Ointments">Ointments</option>
              <option value="Personal Care">Personal Care</option>
              <option value="Baby Care">Baby Care</option>
              <option value="First Aid">First Aid</option>
            </select>
          </div>
          <div className="add-price flex-col">
            <p>Product price</p>
            <input onChange={onChangeHandler} value={data.price} type="Number" name='price' placeholder='$20' />
          </div>
        </div>
        <button type='submit' className='add-btn'>Add</button>
      </form>
      
    </div>
  )
}

export default Add
