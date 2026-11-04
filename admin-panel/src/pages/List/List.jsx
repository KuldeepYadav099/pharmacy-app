import React, { useEffect, useState } from 'react'
import './List.css'
import axios from "axios"
import { toast } from "react-toastify"
import { useAdmin } from '../../context/AdminContext'

const List = ({url}) => {

  const [list, setList] = useState([]);
  const { token } = useAdmin();

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/med/list`);
    if (response.data.success) {
      setList(response.data.data)
    }
    else {
      toast.error("Error")
    }
  }

  const removeMed = async(medId) => {
    const response = await axios.post(`${url}/api/med/remove`,{id:medId},{headers:{token}});
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message)
    }
    else{
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList();
  }, [])


  return (
    <div className='list add flex-col'>
      <p>All Medicine List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className='list-table-format'>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <p onClick={()=>removeMed(item._id)} className='cursor'>X</p>
            </div>

          )
        })}
      </div>

    </div>
  )
}

export default List
